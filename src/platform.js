export function detectPlatform(ua = navigator.userAgent) {
  const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  const android = /Android/i.test(ua)
  const ios = !android && (/iPhone|iPad|iPod/i.test(ua) || isIPadOS)
  const wechat = /MicroMessenger/i.test(ua)
  const qq = /\bQQ\//i.test(ua) && !wechat
  const weibo = /Weibo/i.test(ua)
  const douyin = /aweme|BytedanceWebview/i.test(ua)
  return {
    os: ios ? 'ios' : android ? 'android' : 'desktop',
    inAppBrowser: wechat || qq || weibo || douyin,
  }
}
