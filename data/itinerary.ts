export interface Activity {
  time: string;
  title: string;
  description: string;
  location?: string;
  note?: string;
}

export interface DayPlan {
  day: number;
  date: string;
  title: string;
  route: string;
  activities: Activity[];
}

export const TRIP_INFO = {
  title: "Chuyến đi Pù Luông – Tết Dương Lịch 2027",
  subtitle: "Gia đình 5 người (2 người lớn, 3 trẻ nhỏ) • Ô tô tự lái",
  duration: "3 Ngày 2 Đêm (01/01 – 03/01/2027)",
  accommodation: "Halora Puluong Retreat (Bản Đôn, Pù Luông)",
  routeOutbound: "Hà Nội → Đèo Đá Trắng → Mai Châu → QL15C → Halora Puluong (~185km)",
  routeInbound: "Pù Luông → Cẩm Thủy (Đường HCM) → Xuân Mai → Hà Nội (~165km)",
};

export const ITINERARY: DayPlan[] = [
  {
    day: 1,
    date: "Thứ Sáu, 01/01/2027",
    title: "Hà Nội – Đèo Đá Trắng – Mai Châu – Pù Luông",
    route: "Đại lộ Thăng Long → Cao tốc Hòa Bình → QL6 → QL15C",
    activities: [
      {
        time: "07:00",
        title: "Xuất phát từ Hà Nội",
        description: "Di chuyển theo hướng Đại lộ Thăng Long – Cao tốc Hòa Lạc – Hòa Bình.",
      },
      {
        time: "09:00 – 09:30",
        title: "Check-in Đèo Đá Trắng (Thung Khe)",
        description: "Nghỉ chân, chụp ảnh, cho các bé ăn nhẹ (ngô luộc, trứng nướng, cơm lam).",
        note: "Đỉnh đèo nhiều gió và sương mù, mặc áo ấm và trông chừng các bé gần lan can.",
      },
      {
        time: "10:30 – 13:30",
        title: "Tham quan & Ăn trưa tại Bản Lác (Mai Châu)",
        description: "Thuê xe điện dạo quanh bản (rất nhẹ nhàng cho trẻ nhỏ), ăn trưa đặc sản Thái (gà đồi, lợn mán, xôi ngũ sắc).",
      },
      {
        time: "13:30 – 15:00",
        title: "Di chuyển sang Pù Luông & Nhận phòng",
        description: "Đi theo tuyến QL15C (~45km đường đèo), nhận phòng tại Halora Puluong Retreat.",
      },
      {
        time: "16:00 – 18:00",
        title: "Dạo bộ quanh Bản Đôn",
        description: "Thong thả ngắm ruộng bậc thang và tận hưởng không khí vùng cao quanh khuôn viên resort.",
      },
      {
        time: "19:00",
        title: "Ăn tối tại Halora Puluong Retreat",
        description: "Thưởng thức bữa tối ấm cúng tại nhà hàng của khu nghỉ.",
        note: "Cần đặt bàn và thực đơn trước với resort.",
      },
    ],
  },
  {
    day: 2,
    date: "Thứ Bảy, 02/01/2027",
    title: "Bè Tre Suối Chàm – Guồng Nước – Thác Hiêu",
    route: "Bản Đôn ↔ Chiềng Lau ↔ Cổ Lũng",
    activities: [
      {
        time: "07:30 – 08:30",
        title: "Ăn sáng tại resort",
        description: "Thưởng thức bữa sáng và tận hưởng không gian yên tĩnh buổi sớm.",
      },
      {
        time: "09:00 – 11:30",
        title: "Đi Bè Tre Suối Chàm & Ngắm Guồng Nước",
        description: "Di chuyển ra khu vực Chiềng Lau, ngồi bè tre trôi nhẹ trên dòng suối êm ngắm guồng nước khổng lồ.",
        note: "Trải nghiệm an toàn, không mất sức, rất phù hợp với trẻ nhỏ.",
      },
      {
        time: "12:00 – 13:30",
        title: "Ăn trưa đặc sản địa phương",
        description: "Thưởng thức món vịt Cổ Lũng quay cùng các món đặc sản suối.",
      },
      {
        time: "14:30 – 16:30",
        title: "Tham quan chân Thác Hiêu hoặc Nghỉ dưỡng",
        description: "Đi bộ đoạn ngắn ngắm chân thác (không leo tầng cao trơn trượt) hoặc quay về resort nghỉ ngơi, vui chơi tự do.",
      },
      {
        time: "19:00",
        title: "Ăn tối tại resort",
        description: "Đặt set lẩu gà đồi hoặc lẩu cá tầm cho buổi tối mùa đông.",
      },
    ],
  },
  {
    day: 3,
    date: "Chủ Nhật, 03/01/2027",
    title: "Chợ Phố Đoàn – Suối Cá Thần Cẩm Lương – Hà Nội",
    route: "Bản Đôn → Chợ Phố Đoàn → Cẩm Thủy → Đường HCM → Hà Nội",
    activities: [
      {
        time: "07:30 – 08:30",
        title: "Ăn sáng & Thu dọn hành lý",
        description: "Ăn sáng tại resort và chuẩn bị đồ đạc trả phòng.",
      },
      {
        time: "08:45 – 09:45",
        title: "Khám phá phiên Chợ Phố Đoàn",
        description: "Chủ Nhật đúng phiên chợ chính vùng cao nhộn nhịp, cho các bé trải nghiệm văn hóa và mua quà địa phương.",
      },
      {
        time: "10:00 – 11:15",
        title: "Trả phòng & Di chuyển hướng Cẩm Thủy",
        description: "Rời Pù Luông theo trục đường về Cẩm Thủy.",
      },
      {
        time: "11:15 – 12:30",
        title: "Tham quan Suối Cá Thần Cẩm Lương",
        description: "Đường đi bộ bằng phẳng, ngắn; các bé thỏa thích ngắm hàng nghìn con cá lớn dưới suối.",
      },
      {
        time: "12:30 – 13:45",
        title: "Ăn trưa tại Cẩm Thủy",
        description: "Nghỉ ngơi và ăn trưa gần khu vực Suối Cá thần hoặc thị trấn Cẩm Thủy.",
      },
      {
        time: "14:00 – 17:00",
        title: "Lái xe về Hà Nội",
        description: "Di chuyển theo đường Hồ Chí Minh qua Cầu Xuân Mai về Hà Nội. Kết thúc chuyến đi.",
      },
    ],
  },
];

export const CHECKLIST_ITEMS = [
  "Đặt trước bữa tối ngày 01/01 & 02/01 tại Halora Puluong Retreat",
  "Liên hệ đặt trước bè tre tại Suối Chàm (tránh chờ đợi dịp lễ)",
  "Kiểm tra phanh, lốp, đèn sương mù và nước rửa kính ô tô",
  "Áo khoác ấm, mũ len, tất, giày thể thao chống trơn cho 3 bé",
  "Túi thuốc gia đình: hạ sốt, dầu tràm, thuốc chống say xe, băng cá nhân",
  "Đồ ăn vặt, sữa, nước ấm mang theo trên xe cho trẻ nhỏ",
];
