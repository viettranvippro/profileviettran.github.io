/**
 * ============================================================================
 * CẤU HÌNH NỘI DUNG PORTFOLIO CÁ NHÂN — TRẦN HOÀNG VIỆT
 * ============================================================================
 * Hướng dẫn chỉnh sửa sau này:
 * - Chỉ cần điền nội dung vào các trường bên dưới rồi lưu tệp.
 * - Khi mảng intro / skills / achievements còn trống ([]), trang sẽ tự động
 *   hiển thị khung "Lưu bạch" (đang cập nhật) thanh nhã.
 * - Khi bạn thêm dữ liệu vào, giao diện sẽ tự động chuyển sang bố cục đầy đủ.
 * ============================================================================
 */
window.PORTFOLIO_DATA = {
  // Họ tên hiển thị chính và chữ trên ấn triện chu sa
  name: "Trần Hoàng Việt",
  sealChar: "越",

  // Câu đề từ ngắn ở phần mở đầu (để chuỗi rỗng "" nếu muốn ẩn hoàn toàn)
  epigraph: "Vũ quá thiên thanh — Lặng lẽ tích lũy, thong dong tiến bước.",

  // Đường dẫn ảnh chân dung (để "" nếu chưa dùng ảnh; khi điền URL/đường dẫn
  // ảnh sẽ tự hiển thị trong khung tròn nguyệt động môn cạnh tên)
  avatar: "",
  avatarAlt: "Chân dung Trần Hoàng Việt",

  // --------------------------------------------------------------------------
  // 1. GIỚI THIỆU BẢN THÂN (序)
  // Mỗi phần tử trong mảng paragraphs là một đoạn văn ngắn.
  // Ví dụ khi bạn muốn thêm:
  //   paragraphs: [
  //     "Đoạn giới thiệu thứ nhất về bản thân và định hướng hiện tại...",
  //     "Đoạn giới thiệu thứ hai về mối quan tâm hoặc phương châm làm việc..."
  //   ],
  //   meta: [
  //     { label: "Định hướng", value: "Nghiên cứu & Sáng tạo" },
  //     { label: "Nơi sống", value: "Hà Nội" }
  //   ]
  // --------------------------------------------------------------------------
  intro: {
    paragraphs: [],
    meta: [],
    emptyText: "Khoảng lưu bạch — Phần giới thiệu bản thân đang được chuẩn bị."
  },

  // --------------------------------------------------------------------------
  // 2. KỸ NĂNG (技)
  // Ví dụ khi bạn muốn thêm:
  //   items: [
  //     {
  //       name: "Phân tích & Tổng hợp tài liệu",
  //       category: "Tư duy",
  //       detail: "Hệ thống hóa lập luận, tóm lược văn bản học thuật."
  //     },
  //     {
  //       name: "Ứng dụng công cụ số & AI",
  //       category: "Công cụ",
  //       detail: "Soạn thảo, tra cứu và tổ chức quy trình làm việc."
  //     }
  //   ]
  // --------------------------------------------------------------------------
  skills: {
    items: [],
    emptyText: "Đang cập nhật — Danh mục kỹ năng sẽ được bổ sung tại đây."
  },

  // --------------------------------------------------------------------------
  // 3. THÀNH TÍCH (績)
  // Ví dụ khi bạn muốn thêm:
  //   items: [
  //     {
  //       year: "2026",
  //       title: "Tên giải thưởng hoặc cột mốc nổi bật",
  //       issuer: "Đơn vị tổ chức / Ghi nhận",
  //       detail: "Mô tả ngắn gọn một dòng về thành tích này."
  //     }
  //   ]
  // --------------------------------------------------------------------------
  achievements: {
    items: [],
    emptyText: "Đang cập nhật — Các cột mốc và thành tích sẽ được ghi nhận tại đây."
  },

  // --------------------------------------------------------------------------
  // 4. LIÊN HỆ (訊) — Đã điền sẵn 4 kênh chính thức
  // --------------------------------------------------------------------------
  contacts: [
    {
      id: "gmail",
      label: "Gmail",
      display: "26032625@vnu.edu.vn",
      href: "mailto:26032625@vnu.edu.vn",
      copyValue: "26032625@vnu.edu.vn",
      copyFeedback: "Đã sao chép địa chỉ email",
      external: false
    },
    {
      id: "facebook",
      label: "Facebook",
      display: "facebook.com/Viettran1011",
      href: "https://www.facebook.com/Viettran1011/",
      copyValue: "",
      copyFeedback: "",
      external: true
    },
    {
      id: "zalo",
      label: "Zalo",
      display: "0369 793 084",
      href: "https://zalo.me/0369793084",
      copyValue: "0369793084",
      copyFeedback: "Đã sao chép số Zalo",
      external: true
    },
    {
      id: "discord",
      label: "Discord",
      display: "ID · 1395821967008862269",
      href: "https://discord.com/users/1395821967008862269",
      copyValue: "",
      copyFeedback: "",
      external: true
    }
  ],

  // Câu chú giải ngắn hiện khẽ khi bấm vào ấn triện chu sa ở phần mở đầu
  sealNote: "Vũ quá thiên thanh vân phá xứ — Trời xanh sau mưa nơi mây tan."
};
