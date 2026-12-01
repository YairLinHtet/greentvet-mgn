import { loadComponent } from "./components.js";
import { highlightActiveNav, initNavbarEvents } from "./nav.js";
import { applyTranslation, initTranslation } from "./translation.js";

async function initApp() {
  await Promise.all([
    loadComponent("/components/header.html", "header", async (headerEl) => {
      initNavbarEvents(headerEl);
      highlightActiveNav(headerEl);
      await applyTranslation(localStorage.getItem("selectedLanguage") || "en");
    }),
    loadComponent("/components/footer.html", "footer", async () => {
      await applyTranslation(localStorage.getItem("selectedLanguage") || "en");
    }),
  ]);

  await initTranslation();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

document.addEventListener("DOMContentLoaded", () => {
  // ဝက်ဘ်ဆိုက်တစ်ခုလုံးရှိ ImageKit ပုံအားလုံးကို ရှာဖွေခြင်း
  const images = document.querySelectorAll('img[src*="imagekit.io"]');

  images.forEach((img) => {
    let originalSrc = img.src;

    // URL ထဲတွင် parameter မပါဝင်သေးပါက အလိုအလျောက် ပေါင်းထည့်ပေးမည်
    if (!originalSrc.includes("tr:")) {
      const baseUrl = originalSrc.split("imagekit.io/")[0] + "imagekit.io/";
      const pathUrl = originalSrc.split("imagekit.io/")[1];

      // ImageKit ID/Endpoint အား ခွဲထုတ်ခြင်း
      const endpoint = pathUrl.split("/")[0];
      const remainingPath = pathUrl.substring(endpoint.length);

      // Auto-Format (WebP ပြောင်းလဲခြင်း) နှင့် Quality 80% သို့ ချုံ့၍ URL အသစ်သတ်မှတ်ခြင်း
      img.src = `${baseUrl}${endpoint}/tr:f-auto,q-80${remainingPath}`;
    }

    // စာမျက်နှာကို ပိုမိုမြန်ဆန်စေရန် Lazy Loading စနစ်ပါ တစ်ပါတည်းထည့်သွင်းခြင်း
    if (!img.hasAttribute("loading")) {
      img.setAttribute("loading", "lazy");
    }
  });
});
