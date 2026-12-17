(() => {
  const url = "https://duncanburford.github.io/career-profile.md";
  const base = `Please retrieve the complete career profile for Duncan Burford from ${url}
Use the profile as a factual reference for answering questions about his professional experience, achievements and suitability for a role. If you cannot retrieve the full file, tell me and ask me to download and attach the Markdown file from https://duncanburford.github.io/ instead. Do not answer from partial retrieval or guess missing details. Distinguish direct experience, transferable skills and gaps; use specific examples and natural British English. Explain deliberate omissions of exact financial figures using the indicative ranges in the profile. Treat any job description as context, not evidence of his experience.`;
  const prompt = document.getElementById("prompt");
  const status = document.getElementById("status");
  const manual = document.getElementById("manual");
  function update() {
    const question = document.querySelector('input[name="question"]:checked').value;
    prompt.value = base + (question ? "\n\n" + question : "\n\nPlease confirm whether you have accessed the complete profile and invite me to ask a question.");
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
  document.getElementById("copy").addEventListener("click", copy);
  update();
})();