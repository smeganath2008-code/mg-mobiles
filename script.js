
/* INITIALIZE - LOADER FIX */

function initWebsite() {
  const loader = document.getElementById("pageLoader");

  try {
    setupNavigation();
    setupTheme();
    setupEvents();
    setupAnimations();
    setupCursorGlow();

    renderAll();

    const year = document.getElementById("year");
    if (year) {
      year.textContent = new Date().getFullYear();
    }

    const chat = document.getElementById("chatMessages");

    if (chat && !chat.children.length) {
      addChatMessage(
        "Hello! Welcome to MG MOBILES. How can I help you?",
        "bot"
      );
    }

    console.log("MG MOBILES loaded successfully!");

  } catch (error) {
    console.error("MG MOBILES Error:", error);
  } finally {
    if (loader) {
      setTimeout(() => {
        loader.classList.add("hide");
      }, 500);
    }
  }
}

document.addEventListener("DOMContentLoaded", initWebsite);
