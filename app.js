const marketingForm = document.querySelector("#marketing-form");
const outreachForm = document.querySelector("#outreach-form");

function showResult(id, text) {
  document.querySelector("#" + id).textContent = text;
  document.querySelector("#" + id + "-wrap").hidden = false;
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    document.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
      panel.hidden = panel.id !== tab.getAttribute("aria-controls");
    });
  });
});

marketingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const business = document.querySelector("#business").value.trim();
  const offer = document.querySelector("#offer").value.trim();
  const tone = document.querySelector("#tone").value;
  const openings = {
    friendly: "A little something worth sharing!",
    professional: "Discover a thoughtful solution for your needs.",
    premium: "Made with care. Designed to stand apart.",
    playful: "Your next favorite find might be right here!"
  };
  const endings = {
    friendly: "Have questions? Send us a message — we'd love to help.",
    professional: "Contact us to learn more or discuss your requirements.",
    premium: "Get in touch for details and a personalized experience.",
    playful: "Curious? Drop us a message and let's make it happen!"
  };
  const draft = openings[tone] + "\n\nAt " + business + ", we're highlighting " + offer + ". We focus on making every customer experience useful, simple, and worth coming back for.\n\n" + endings[tone] + "\n\n#" + business.replace(/[^a-z0-9]/gi, "");
  showResult("marketing-result", draft);
});

outreachForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const customer = document.querySelector("#customer").value.trim();
  const reason = document.querySelector("#reason").value.trim();
  const channel = document.querySelector("#channel").value;
  const greeting = customer ? "Hi " + customer + "," : "Hello,";
  let message = greeting + "\n\nI hope you're doing well. I'm reaching out because I thought you might be interested in " + reason + ".";
  if (channel === "email") {
    message += "\n\nIf this sounds relevant, I'd be happy to share more details or answer any questions.\n\nBest,\n[Your name]";
  } else {
    message += "\n\nWould you be open to hearing a little more? No pressure at all!";
  }
  showResult("outreach-result", message);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const text = document.querySelector("#" + button.dataset.copy).textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied!";
      setTimeout(() => { button.textContent = "Copy text"; }, 1600);
    } catch {
      button.textContent = "Select text to copy";
    }
  });
});
