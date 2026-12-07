export interface Activity {
  time: string;
  title: string;
  description: string;
  location?: string;
  mapLabel?: string;
  mapUrl?: string;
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
        mapLabel: "Cao tốc Hòa Lạc - Hòa Bình",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Cao+toc+Hoa+Lac+Hoa+Binh",
      },
      {
        time: "09:00 – 09:30",
        title: "Check-in Đèo Đá Trắng (Thung Khe)",
        description: "Nghỉ chân, chụp ảnh, cho các bé ăn nhẹ (ngô luộc, trứng nướng, cơm lam).",
        mapLabel: "Đèo Đá Trắng (Thung Khe)",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Deo+Da+Trang+Thung+Khe+Mai+Chau",
        note: "Đỉnh đèo nhiều gió và sương mù, mặc áo ấm và trông chừng các bé gần lan can.",
      },
      {
        time: "10:30 – 13:30",
        title: "Tham quan & Ăn trưa tại Bản Lác (Mai Châu)",
        description: "Thuê xe điện dạo quanh bản (rất nhẹ nhàng cho trẻ nhỏ), ăn trưa đặc sản Thái (gà đồi, lợn mán, xôi ngũ sắc).",
        mapLabel: "Bản Lác, Mai Châu",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Ban+Lac+Mai+Chau+Hoa+Binh",
      },
      {
        time: "13:30 – 15:00",
        title: "Di chuyển sang Pù Luông & Nhận phòng",
        description: "Đi theo tuyến QL15C (~45km đường đèo), nhận phòng tại Halora Puluong Retreat.",
        mapLabel: "Halora Puluong Retreat",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Halora+Puluong+Retreat+Ban+Don",
      },
      {
        time: "16:00 – 18:00",
        title: "Dạo bộ quanh Bản Đôn",
        description: "Thong thả ngắm ruộng bậc thang và tận hưởng không khí vùng cao quanh khuôn viên resort.",
        mapLabel: "Bản Đôn, Pù Luông",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Ban+Don+Pu+Luong+Ba+Thuoc",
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
        mapLabel: "Bè tre Suối Chàm - Chiềng Lau",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Suoi+Cham+Pu+Luong+Ba+Thuoc",
        note: "Trải nghiệm an toàn, không mất sức, rất phù hợp với trẻ nhỏ.",
      },
      {
        time: "12:00 – 13:30",
        title: "Ăn trưa đặc sản địa phương",
        description: "Thưởng thức món vịt Cổ Lũng quay cùng các món đặc sản suối.",
        mapLabel: "Khu vực Cổ Lũng, Pù Luông",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Co+Lung+Ba+Thuoc+Thanh+Hoa",
      },
      {
        time: "14:30 – 16:30",
        title: "Tham quan chân Thác Hiêu hoặc Nghỉ dưỡng",
        description: "Đi bộ đoạn ngắn ngắm chân thác (không leo tầng cao trơn trượt) hoặc quay về resort nghỉ ngơi, vui chơi tự do.",
        mapLabel: "Thác Hiêu, Pù Luông",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Thac+Hieu+Pu+Luong+Ba+Thuoc",
      },
      {
        time: "19:00",
        title: "Ăn tối tại resort",
        description: "Đặt set lẩu gà đồi hoặc lẩu cá tầm cho buổi tối mùa đông.",
        mapLabel: "Halora Puluong Retreat",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Halora+Puluong+Retreat+Ban+Don",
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
        mapLabel: "Chợ Phố Đoàn",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Cho+Pho+Doan+Ba+Thuoc+Thanh+Hoa",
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
        mapLabel: "Suối Cá Thần Cẩm Lương",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Suoi+Ca+Than+Cam+Luong+Cam+Thuy",
      },
      {
        time: "12:30 – 13:45",
        title: "Ăn trưa tại Cẩm Thủy",
        description: "Nghỉ ngơi và ăn trưa gần khu vực Suối Cá thần hoặc thị trấn Cẩm Thủy.",
        mapLabel: "Thị trấn Phong Sơn, Cẩm Thủy",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Thi+tran+Phong+Son+Cam+Thuy+Thanh+Hoa",
      },
      {
        time: "14:00 – 17:00",
        title: "Lái xe về Hà Nội",
        description: "Di chuyển theo đường Hồ Chí Minh qua Cầu Xuân Mai về Hà Nội. Kết thúc chuyến đi.",
        mapLabel: "Cầu Xuân Mai (Đường HCM)",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Cau+Xuan+Mai+Chuong+My+Ha+Noi",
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
