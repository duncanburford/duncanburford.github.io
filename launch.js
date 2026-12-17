(() => {
  const base = `Explore Duncan Burford’s interactive career profile at https://duncanburford.github.io/career-profile.md. Welcome me briefly, follow the profile’s guidance and use the complete file to answer my questions. If access is incomplete, say so and offer the download option.`;
  const prompt = document.getElementById("prompt");
  const status = document.getElementById("status");
  const manual = document.getElementById("manual");
  function update() {
    const question = document.querySelector('input[name="question"]:checked')?.value || "";
    prompt.value = base + (question ? "\n\n" + question : "");
    const chat = document.querySelector('[data-app="chatgpt"]');
    const target = new URL("https://chatgpt.com/");
    target.searchParams.set("q", prompt.value);
    chat.href = target.href;
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt.value);
      status.textContent = "Prompt copied. Paste it into your AI assistant if it is not already entered.";
    } catch {
      manual.open = true;
      prompt.focus();
      prompt.select();
      status.textContent = "Automatic copying was unavailable. Copy the selected prompt manually.";
    }
  }
  document.querySelectorAll('input[name="question"]').forEach(el => el.addEventListener("change", update));
  document.querySelectorAll("[data-app]").forEach(el => el.addEventListener("click", () => { void copy(); }));
  document.getElementById("clear-question").addEventListener("click", () => {
    document.querySelectorAll('input[name="question"]').forEach(el => { el.checked = false; });
    update();
  });
  document.getElementById("copy").addEventListener("click", copy);
  update();
})();