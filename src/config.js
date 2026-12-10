// 下载地址集中在这里修改。留空 ('') 的按钮会显示「即将上线」并禁用。
export const config = {
  appName: 'KissBanana',
  domain: 'www.kissbanana.com',

  ios: {
    // 企业签名 / Ad-Hoc 的 manifest（plist）地址，必须是 HTTPS。
    // 改用 App Store / TestFlight 时，把 url 直接换成商店链接，并把 enterprise 改成 false。
    manifestUrl: 'https://game-sport.s3-ap-east-1.amazonaws.com/app/kissbanana.plist',
    get url() {
      return this.manifestUrl
        ? `itms-services://?action=download-manifest&url=${encodeURIComponent(this.manifestUrl)}`
        : ''
    },
    enterprise: true, // 安装后需要用户在设置里「信任」企业开发者，会弹出引导
    version: '1.0',
  },

  android: {
    // APK 直链（可以放到 public/download/ 下，写成 './download/kissbanana.apk'）
    apkUrl: '',
    // 可选：Google Play 地址，填写后会在 Android 按钮下方多一个入口
    googlePlayUrl: '',
    version: '1.0.0',
    size: '',
  },

  websites: [
    { name: { zh: '主站', en: 'Primary website', vi: 'Trang chính' }, url: 'https://www.banana7788.com/' },
    { name: { zh: '备用站点 1', en: 'Alternative website 1', vi: 'Trang dự phòng 1' }, url: 'https://www.banana8899.com/' },
  ],

  termsUrl: '',
  helpUrl: '',
}
