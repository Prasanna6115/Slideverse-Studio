/* Public catalogue metadata only. PPTX file paths are intentionally never requested or exposed. */
(function () {
  "use strict";
  const bundled = Array.isArray(window.SLIDEVERSE_TEMPLATES) ? window.SLIDEVERSE_TEMPLATES.slice() : [];
  const url = window.SLIDEVERSE_SUPABASE_URL, key = window.SLIDEVERSE_SUPABASE_ANON_KEY;
  const emit = items => {
    window.SLIDEVERSE_TEMPLATES = items;
    window.dispatchEvent(new CustomEvent("slideverse:catalog-updated", { detail: items }));
  };
  async function refresh() {
    if (!window.supabase || !url || !key) return;
    try {
      const client = window.supabase.createClient(url, key);
      const { data, error } = await client.from("templates")
        .select("id,title,category,description,access,price,status,preview_url,slide_count,created_at")
        .eq("status", "published").order("created_at", { ascending: false });
      if (error) throw error;
      const live = (data || []).map(t => ({
        id: t.id, title: t.title, category: t.category, description: t.description || "",
        access: t.access, price: Number(t.price || 0), format: "PowerPoint",
        slides: Number(t.slide_count || 0),
        thumbnails: t.preview_url && /^https:\/\//i.test(t.preview_url) ? [t.preview_url] : []
      }));
      const titles = new Set(live.map(t => t.title.trim().toLowerCase()));
      emit([...live, ...bundled.filter(t => !titles.has(String(t.title || "").trim().toLowerCase()))]);
    } catch (error) {
      console.warn("Slideverse live catalog could not load; showing bundled templates.", error);
    }
  }
  refresh();
  window.addEventListener("focus", refresh);
  window.setInterval(refresh, 30000);
}());
