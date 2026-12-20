const script = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2358001595051261');
fbq('track', 'PageView');
`;

const noscript =
  '<img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=2358001595051261&amp;ev=PageView&amp;noscript=1" />';

// Adds the Meta Pixel to every page; build only, so local dev visits are not tracked.
export default {
  name: 'meta-pixel',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'script', children: script, injectTo: 'head' },
    // <img> is not valid inside <head>, so the fallback goes in <body>.
    { tag: 'noscript', children: noscript, injectTo: 'body-prepend' },
  ],
};
