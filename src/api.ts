export function open() {
  const userAgent = navigator.userAgent;
  let storeUrl =
    "https://chromewebstore.google.com/detail/tweakit-custom-themes-for/gkeoohnfijokalcjimhnodjlbdgfbibb";
  // let storeUrl = "https://addons.mozilla.org/en-US/firefox/addon/tweak-it/"

  if (userAgent.includes("Firefox")) {
    storeUrl = "https://addons.mozilla.org/en-US/firefox/addon/tweak-it/";
  }

  window.open(storeUrl, "_blank");
}