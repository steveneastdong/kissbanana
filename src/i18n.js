export const languages = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'English' },
  { code: 'vi', label: 'Tiếng Việt' },
]

export const messages = {
  zh: {
    title: ['下载', ' APP'],
    subtitle: '请只在本页面下载 KissBanana，避免从非官方渠道获取，保障账号安全。',
    comingSoon: '即将上线',
    downloadOn: '前往下载',
    ios: 'iOS 版',
    apk: 'Android 版',
    googlePlay: '或前往 Google Play',
    detected: { ios: '已识别为 iPhone / iPad', android: '已识别为 Android 设备', desktop: '请用手机扫码下载' },
    version: '版本',
    websites: '网站链接',
    visit: '访问',
    help: [
      ['安装说明', '点击上方 App Store 或 Android 按钮，按提示完成安装。'],
      ['链接打不开？', '请检查网络后重试，或使用上方的备用网站链接。'],
      ['官方下载', '只使用本页的下载按钮，不要安装聊天消息或其他来源发来的安装包。'],
    ],
    terms: '条款与政策',
    helpCenter: '帮助中心',
    rights: '保留所有权利。',
    inApp: {
      banner: '当前在 App 内置浏览器中，可能无法下载',
      title: '请在浏览器中打开',
      steps: ['点击右上角「···」', '选择「在浏览器中打开」'],
      ok: '我知道了',
    },
    iosGuide: {
      title: '安装提示',
      steps: [
        '在弹出的对话框中点击「安装」，然后回到桌面查看安装进度。',
        '安装完成后先不要打开，进入「设置 › 通用 › VPN与设备管理」。',
        '在「企业级 App」中点击对应的开发者，选择「信任」。',
        '回到桌面打开 KissBanana 即可使用。',
      ],
      note: '如果点击后没有反应，请使用 Safari 浏览器打开本页面。',
      ok: '好的',
    },
    androidGuide: {
      title: '安装提示',
      steps: [
        '安装包开始下载后，在通知栏或「文件管理 › 下载」中打开它。',
        '如提示「禁止安装未知来源应用」，请在设置中允许浏览器安装应用。',
        '点击「安装」，完成后即可打开 KissBanana。',
      ],
      ok: '好的',
    },
    qr: { title: '用手机扫码下载', hint: '使用手机相机或浏览器扫描二维码', close: '关闭' },
  },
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
      ['Installation', 'Choose App Store or Android above and follow the installation steps.'],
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
      ['Cài đặt', 'Chọn App Store hoặc Android ở trên rồi làm theo hướng dẫn cài đặt.'],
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

export function initialLang() {
  const saved = localStorage.getItem('lang')
  if (saved && messages[saved]) return saved
  const nav = (navigator.language || '').toLowerCase()
  if (nav.startsWith('zh')) return 'zh'
  if (nav.startsWith('vi')) return 'vi'
  return 'en'
}
