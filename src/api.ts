import { onMounted, ref } from "vue";

export const CHROME_URL =
  "https://chromewebstore.google.com/detail/tweakit-custom-themes-for/gkeoohnfijokalcjimhnodjlbdgfbibb";
export const FIREFOX_URL =
  "https://addons.mozilla.org/en-US/firefox/addon/tweak-it/";

export type Browser = "Chrome" | "Edge" | "Firefox";

// The store link for the visitor's browser. Pages are pre-rendered with the
// Chrome link, then switched once the browser is known.
export function useStore() {
  const browser = ref<Browser>("Chrome");
  const url = ref(CHROME_URL);

  onMounted(() => {
    const userAgent = navigator.userAgent;
    if (userAgent.includes("Firefox")) {
      browser.value = "Firefox";
      url.value = FIREFOX_URL;
    } else if (userAgent.includes("Edg/")) {
      // Edge installs from the Chrome Web Store.
      browser.value = "Edge";
    }
  });

  return { browser, url };
}
