/* Search the article library as it grows. Static HTML is readable without JS. */
(() => {
  const list = document.getElementById("post-list");
  if (!list) return;
  const posts = Array.from(list.querySelectorAll(".post"));
  const wrap = document.getElementById("search-wrap");
  const input = document.getElementById("search");
  const empty = document.getElementById("no-results");
  if (posts.length < 2 || !wrap || !input || !empty) return;
  wrap.hidden = false;
  input.addEventListener("input", () => {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    posts.forEach(post => {
      const text = (post.dataset.search || post.textContent).toLowerCase();
      post.hidden = !words.every(word => text.includes(word));
      if (!post.hidden) visible++;
    });
    empty.hidden = visible > 0;
  });
})();
