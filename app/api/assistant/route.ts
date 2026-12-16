import { NextResponse } from "next/server";
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { getDb } from "../../../lib/db";

export const dynamic = "force-dynamic";

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description:
        "Câu trả lời thân thiện, ngắn gọn, chính xác bằng tiếng Việt cho người dùng.",
    },
    action: {
      type: Type.STRING,
      description:
        "Hành động cần thực hiện với database: 'none' (chỉ hỏi đáp), 'update_activity' (sửa hoạt động có sẵn), 'add_activity' (thêm hoạt động mới), 'delete_activity' (xóa hoạt động), hoặc 'add_checklist' (thêm mục vào checklist).",
    },
    activityId: {
      type: Type.INTEGER,
      description: "ID của hoạt động cần sửa hoặc xóa (bắt buộc nếu action là update_activity hoặc delete_activity).",
    },
    dayNumber: {
      type: Type.INTEGER,
      description: "Số thứ tự ngày (1, 2, hoặc 3) nếu thêm/sửa hoạt động.",
    },
    timeRange: {
      type: Type.STRING,
      description: "Khung giờ (ví dụ: '18:30' hoặc '14:00 – 16:00').",
    },
    title: {
      type: Type.STRING,
      description: "Tiêu đề hoạt động.",
    },
    description: {
      type: Type.STRING,
      description: "Mô tả chi tiết hoạt động.",
    },
    note: {
      type: Type.STRING,
      description: "Lưu ý thêm (nếu có).",
    },
    mapLabel: {
      type: Type.STRING,
      description: "Tên địa điểm hiển thị trên nút Google Maps (nếu có).",
    },
    mapUrl: {
      type: Type.STRING,
      description:
        "Link tìm kiếm Google Maps chuẩn dạng https://www.google.com/maps/search/?api=1&query=... (nếu có địa điểm mới).",
    },
    checklistLabel: {
      type: Type.STRING,
      description: "Nội dung mục cần thêm vào checklist (nếu action là add_checklist).",
    },
  },
  required: ["reply", "action"],
};

export async function POST(request: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Chưa cấu hình GEMINI_API_KEY trên Vercel." },
        { status: 500 }
      );
    }

    const { message } = await request.json();
    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Tin nhắn không hợp lệ" }, { status: 400 });
    }

    const sql = getDb();
    const [tripInfo] = await sql`SELECT * FROM trip_info LIMIT 1`;
    const activities = await sql`
      SELECT * FROM activities ORDER BY day_number ASC, sort_order ASC
    `;
    const checklist = await sql`
      SELECT * FROM checklist_items ORDER BY sort_order ASC
    `;

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const systemPrompt = `Bạn là trợ lý du lịch thông minh của gia đình 5 người (2 người lớn, 3 trẻ nhỏ) đi Pù Luông dịp Tết Dương lịch 01/01 - 03/01/2027 bằng xe điện VinFast VF8 (pin CATL 87,7 kWh, nghỉ tại Halora Puluong Retreat).

Dữ liệu hiện tại trong Neon Database:
- Thông tin chung: ${JSON.stringify(tripInfo)}
- Danh sách hoạt động (activities): ${JSON.stringify(activities)}
- Danh sách chuẩn bị (checklist): ${JSON.stringify(checklist)}

Nhiệm vụ của bạn:
1. Nếu người dùng hỏi thông tin, tư vấn địa điểm, quán ăn, thời tiết, ước tính pin VF8/trạm sạc V-Green: trả lời chi tiết, thực tế và đặt action = 'none'.
2. Nếu người dùng yêu cầu SỬA một hoạt động hiện có (giờ giấc, tên, mô tả, ghi chú): xác định đúng 'activityId' trong danh sách trên, điền đầy đủ thông tin cập nhật và đặt action = 'update_activity'.
3. Nếu người dùng yêu cầu THÊM hoạt động mới vào ngày 1, 2 hoặc 3: điền 'dayNumber', 'timeRange', 'title', 'description' (và 'mapLabel', 'mapUrl' nếu có địa điểm cụ thể) và đặt action = 'add_activity'.
4. Nếu người dùng yêu cầu XÓA một hoạt động: xác định 'activityId' và đặt action = 'delete_activity'.
5. Nếu người dùng yêu cầu THÊM đồ cần mang / việc cần làm vào checklist: điền 'checklistLabel' và đặt action = 'add_checklist'.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.3,
      },
    });

    const result = JSON.parse(response.text || "{}");
    let dbUpdated = false;

    if (result.action === "update_activity" && result.activityId) {
      await sql`
        UPDATE activities
        SET
          time_range = COALESCE(${result.timeRange || null}, time_range),
          title = COALESCE(${result.title || null}, title),
          description = COALESCE(${result.description || null}, description),
          note = COALESCE(${result.note || null}, note),
          map_label = COALESCE(${result.mapLabel || null}, map_label),
          map_url = COALESCE(${result.mapUrl || null}, map_url)
        WHERE id = ${result.activityId}
      `;
      dbUpdated = true;
    } else if (result.action === "add_activity" && result.dayNumber && result.title) {
      const existingDay = activities.find((a) => a.day_number === result.dayNumber);
      const maxOrder = activities
        .filter((a) => a.day_number === result.dayNumber)
        .reduce((max, a) => Math.max(max, a.sort_order), 0);

      await sql`
        INSERT INTO activities (
          day_number, day_date, day_title, day_route, sort_order,
          time_range, title, description, map_label, map_url, note, is_charging, is_selected
        )
        VALUES (
          ${result.dayNumber},
          ${existingDay?.day_date || `Ngày ${result.dayNumber}`},
          ${existingDay?.day_title || "Lịch trình bổ sung"},
          ${existingDay?.day_route || "Pù Luông"},
          ${maxOrder + 1},
          ${result.timeRange || "Tự do"},
          ${result.title},
          ${result.description || ""},
          ${result.mapLabel || null},
          ${result.mapUrl || null},
          ${result.note || null},
          FALSE,
          TRUE
        )
      `;
      dbUpdated = true;
    } else if (result.action === "delete_activity" && result.activityId) {
      await sql`DELETE FROM activities WHERE id = ${result.activityId}`;
      dbUpdated = true;
    } else if (result.action === "add_checklist" && result.checklistLabel) {
      const maxOrder = checklist.reduce((max, c) => Math.max(max, c.sort_order), 0);
      await sql`
        INSERT INTO checklist_items (sort_order, label, is_checked)
        VALUES (${maxOrder + 1}, ${result.checklistLabel}, FALSE)
      `;
      dbUpdated = true;
    }

    return NextResponse.json({
      reply: result.reply,
      dbUpdated,
    });
  } catch (error) {
    console.error("Gemini Assistant Error:", error);
    return NextResponse.json(
      { error: "Trợ lý Gemini gặp sự cố khi xử lý yêu cầu." },
      { status: 500 }
    );
  }
}
