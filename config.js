/**
 * ============================================================================
 * CẤU HÌNH TRANG CÁ NHÂN — LEEJ
 * ============================================================================
 * Toàn bộ thông tin cá nhân, mạng xã hội, ID game, nhạc nền và tài khoản donate
 * được quản lý tập trung tại đây.
 */

window.PROFILE_CONFIG = {
  // 1. THÔNG TIN CÁ NHÂN
  profile: {
    name: "LeeJ",
    realName: "Nguyễn Thành Doanh",
    // Thay bằng đường dẫn ảnh thật của bạn, ví dụ: "assets/images/avatar.jpg"
    // Khi để trống (""), trang sẽ hiển thị biểu trưng monogram SVG thiết kế riêng cho LeeJ
    avatar: "",
    status: "Online • Sẵn sàng leo rank",
    bio: "Gamer • Content Creator • Đêm nào cũng thức chiến game cùng anh em. Ghé chơi nhớ thả follow hoặc mời mình ly cà phê nhé!",
    badges: ["Gamer", "Creator", "VN"]
  },

  // 2. GIAO DIỆN
  appearance: {
    // Mặc định Dark mode để hợp chủ đề gaming và đảm bảo tương phản tốt
    defaultTheme: "dark"
  },

  // 3. NHẠC NỀN (Mặc định TẮT, chỉ phát khi người dùng tự bấm)
  audio: {
    src: "assets/audio/highland_ascent.mp3",
    title: "Highland Ascent",
    volume: 0.7,
    loop: false
  },

  // 4. MẠNG XÃ HỘI
  socials: [
    {
      id: "facebook",
      name: "Facebook",
      subtitle: "fb.com/doanhnt.274",
      url: "https://www.facebook.com/doanhnt.274",
      color: "#1877F2"
    },
    {
      id: "youtube",
      name: "YouTube",
      subtitle: "@leejgamingvn",
      url: "https://www.youtube.com/@leejgamingvn",
      color: "#FF0000"
    },
    {
      id: "tiktok",
      name: "TikTok",
      subtitle: "@.leejgaming",
      url: "https://www.tiktok.com/@.leejgaming",
      color: "#FE2C55"
    },
    {
      id: "discord",
      name: "Discord",
      subtitle: "@minerapp",
      url: "https://discord.com/users/1418272223847911558",
      color: "#5865F2"
    },
    {
      id: "github",
      name: "GitHub",
      subtitle: "@leej-minerapp",
      ctaHint: "Xem các dự án của mình",
      url: "https://github.com/leej-minerapp",
      fullWidth: true
    }
  ],

  // 5. DANH SÁCH ID GAME (Mỗi tài khoản một hàng và nút sao chép riêng)
  games: [
    {
      icon: "lol",
      name: "LoL / TFT",
      id: "Doanh Chính#27404",
      meta: "Riot ID • League of Legends / TFT",
      copyAriaLabel: "Sao chép Riot ID",
      toastLabel: "Riot ID"
    },
    {
      icon: "minecraft",
      name: "Minecraft",
      id: "MineRapp",
      meta: "Tên nhân vật (Tài khoản 1)",
      copyAriaLabel: "Sao chép tên Minecraft MineRapp",
      toastLabel: "tên Minecraft"
    },
    {
      icon: "minecraft",
      name: "Minecraft",
      id: "BoiiChamChi",
      meta: "Tên nhân vật (Tài khoản 2)",
      copyAriaLabel: "Sao chép tên Minecraft BoiiChamChi",
      toastLabel: "tên Minecraft"
    }
  ],

  // 6. THÔNG TIN DONATE / CHUYỂN KHOẢN NGÂN HÀNG
  donate: {
    title: "Ủng hộ / Donate",
    description: "Quét mã VietQR hoặc bấm Sao chép để lấy nhanh thông tin chuyển khoản.",
    suggestedAmounts: [20000, 50000, 100000, 200000],
    account: {
      bankName: "Ngân hàng Quân Đội (MB Bank)",
      bankId: "MB",
      accountNo: "0705460062",
      accountName: "NGUYEN THANH DOANH",
      addInfo: "Donate cho LeeJ",
      qrTemplate: "compact2"
    }
  },

  // 7. FOOTER
  footer: {
    text: "© 2026 LeeJ"
  }
};
