import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sql = getDb();
    const [tripInfo] = await sql`SELECT * FROM trip_info LIMIT 1`;
    const activities = await sql`
      SELECT * FROM activities ORDER BY day_number ASC, sort_order ASC
    `;
    const checklist = await sql`
      SELECT * FROM checklist_items ORDER BY sort_order ASC
    `;

    return NextResponse.json({ tripInfo, activities, checklist });
  } catch (error) {
    console.error("Neon GET error:", error);
    return NextResponse.json(
      { error: "Không thể tải dữ liệu từ Neon Database" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const sql = getDb();

    // Cập nhật trạng thái tích chọn của checklist
    if (body.type === "toggle_checklist") {
      await sql`
        UPDATE checklist_items
        SET is_checked = ${body.is_checked}
        WHERE id = ${body.id}
      `;
      return NextResponse.json({ success: true });
    }

    // Chuyển đổi phương án lựa chọn (ví dụ chiều Ngày 2)
    if (body.type === "select_option") {
      await sql`
        UPDATE activities
        SET is_selected = (id = ${body.id})
        WHERE option_group = ${body.option_group}
      `;
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Hành động không hợp lệ" }, { status: 400 });
  } catch (error) {
    console.error("Neon PATCH error:", error);
    return NextResponse.json(
      { error: "Lỗi khi cập nhật dữ liệu lên Neon" },
      { status: 500 }
    );
  }
}
