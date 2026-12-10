export const languages = [
  { code: 'en', label: 'English' },
  { code: 'vi', label: 'Tiếng Việt' },
]

export const messages = {
  en: {
    title: ['Download', ' APP'],
    subtitle: 'Download KissBanana only from this page. Avoid unofficial sources for your security.',
    comingSoon: 'Coming soon',
    downloadOn: 'Download on the',
    ios: 'iOS App',
    apk: 'Android APK',
    googlePlay: 'or get it on Google Play',
    detected: { ios: 'iPhone / iPad detected', android: 'Android device detected', desktop: 'Scan with your phone to download' },
    version: 'Version',
    websites: 'Website links',
    visit: 'Visit',
    help: [
      ['Installation', 'Choose iOS or Android above and follow the installation steps.'],
      ['Link not opening?', 'Check your connection, retry, or choose an alternative website link above.'],
      ['Official downloads', 'Use the buttons on this page. Avoid files from messages or unofficial sources.'],
    ],
    terms: 'Terms and Policies',
    helpCenter: 'Help Center',
    rights: 'All rights reserved.',
    inApp: {
      banner: 'Downloads may not work in this in-app browser',
      title: 'Open in your browser',
      steps: ['Tap “···” in the top-right corner', 'Choose “Open in browser”'],
      ok: 'Got it',
    },
    iosGuide: {
      title: 'How to install',
      steps: [
        'Tap “Install” in the prompt, then go to your Home Screen to watch the progress.',
        'When it finishes, open Settings › General › VPN & Device Management.',
        'Under “Enterprise App”, tap the developer and choose “Trust”.',
        'Return to the Home Screen and open KissBanana.',
      ],
      note: 'If nothing happens, open this page in Safari.',
      ok: 'OK',
    },
    androidGuide: {
      title: 'How to install',
      steps: [
        'When the download finishes, open the file from the notification or Files › Downloads.',
        'If installing unknown apps is blocked, allow it for your browser in Settings.',
        'Tap “Install”, then open KissBanana.',
      ],
      ok: 'OK',
    },
    qr: { title: 'Scan to download', hint: 'Scan the QR code with your phone camera', close: 'Close' },
  },
  vi: {
    title: ['Tải ứng dụng', ''],
    subtitle: 'Để an toàn, hãy chỉ tải KissBanana từ trang này. Tránh các nguồn không chính thức.',
    comingSoon: 'Sắp ra mắt',
    downloadOn: 'Tải về trên',
    ios: 'iOS App',
    apk: 'Android APK',
    googlePlay: 'hoặc tải trên Google Play',
    detected: { ios: 'Đã nhận diện iPhone / iPad', android: 'Đã nhận diện thiết bị Android', desktop: 'Quét mã bằng điện thoại để tải' },
    version: 'Phiên bản',
    websites: 'Liên kết trang web',
    visit: 'Truy cập',
    help: [
      ['Cài đặt', 'Chọn iOS hoặc Android ở trên rồi làm theo hướng dẫn cài đặt.'],
      ['Không mở được liên kết?', 'Hãy kiểm tra kết nối mạng rồi thử lại, hoặc chọn một trang web dự phòng ở trên.'],
      ['Nguồn tải chính thức', 'Hãy dùng các nút tải trên trang này. Tránh mở tệp nhận qua tin nhắn hoặc từ nguồn không chính thức.'],
    ],
    terms: 'Điều khoản và chính sách',
    helpCenter: 'Trung tâm trợ giúp',
    rights: 'Bảo lưu mọi quyền.',
    inApp: {
      banner: 'Trình duyệt trong ứng dụng có thể không tải được',
      title: 'Mở bằng trình duyệt',
      steps: ['Nhấn “···” ở góc trên bên phải', 'Chọn “Mở bằng trình duyệt”'],
      ok: 'Đã hiểu',
    },
    iosGuide: {
      title: 'Hướng dẫn cài đặt',
      steps: [
        'Nhấn “Cài đặt” trong hộp thoại, sau đó quay lại Màn hình chính để xem tiến trình.',
        'Khi cài xong, vào Cài đặt › Cài đặt chung › Quản lý VPN & Thiết bị.',
        'Trong mục “Ứng dụng doanh nghiệp”, chọn nhà phát triển và nhấn “Tin cậy”.',
        'Quay lại Màn hình chính và mở KissBanana.',
      ],
      note: 'Nếu không có phản hồi, hãy mở trang này bằng Safari.',
      ok: 'OK',
    },
    androidGuide: {
      title: 'Hướng dẫn cài đặt',
      steps: [
        'Khi tải xong, mở tệp từ thông báo hoặc Tệp › Tải xuống.',
        'Nếu bị chặn cài ứng dụng không rõ nguồn, hãy cho phép trình duyệt trong Cài đặt.',
        'Nhấn “Cài đặt”, sau đó mở KissBanana.',
      ],
      ok: 'OK',
    },
    qr: { title: 'Quét mã để tải', hint: 'Dùng camera điện thoại để quét mã QR', close: 'Đóng' },
  },
}

export const DEFAULT_LANG = 'vi'
