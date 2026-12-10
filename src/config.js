// 下载地址集中在这里修改。留空 ('') 的按钮会显示「即将上线」并禁用。
export const config = {
  appName: 'KissBanana',
  domain: 'www.kissbanana.com',

  ios: {
    // 企业签名 / Ad-Hoc 的 manifest（plist）。iOS 只接受 HTTPS 地址的 plist：
    // - 页面部署在 HTTPS 上时，使用和页面放在一起的 public/kissbanana.plist；
    // - 本地 http 调试时，自动改用 fallbackManifestUrl（S3 上的同一份文件）。
    // 改用 App Store / TestFlight 时，把 url 直接换成商店链接，并把 enterprise 改成 false。
    manifestPath: './kissbanana.plist',
    fallbackManifestUrl: 'https://game-sport.s3-ap-east-1.amazonaws.com/app/kissbanana.plist',
    get manifestUrl() {
      if (location.protocol === 'https:') return new URL(this.manifestPath, location.href).href
      return this.fallbackManifestUrl
    },
    get url() {
      const manifest = this.manifestUrl
      return manifest ? `itms-services://?action=download-manifest&url=${encodeURIComponent(manifest)}` : ''
    },
    enterprise: true, // 安装后需要用户在设置里「信任」企业开发者，会弹出引导
    version: '1.0',
  },

  android: {
    // APK 直链（可以放到 public/download/ 下，写成 './download/kissbanana.apk'）
    apkUrl: './kissbanana.apk',
    // 可选：Google Play 地址，填写后会在 Android 按钮下方多一个入口
    googlePlayUrl: '',
    version: '1.0.0',
    size: '15.9 MB',
  },

  websites: [
    { name: { zh: '主站', en: 'Primary website', vi: 'Trang chính' }, url: 'https://www.banana7788.com/' },
    { name: { zh: '备用站点 1', en: 'Alternative website 1', vi: 'Trang dự phòng 1' }, url: 'https://www.banana8899.com/' },
  ],

  termsUrl: '',
  helpUrl: '',
}
