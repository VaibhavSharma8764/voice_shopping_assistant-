import { speakText } from "./utils.js";

export function setupSpeechRecognition(appState) {
  const micButton = document.getElementById("micButton");
  const voiceStatus = document.getElementById("voiceStatus");
  const languageSelect = document.getElementById("languageSelect");

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    voiceStatus.textContent = "Speech recognition not supported";
    micButton.disabled = true;
    micButton.classList.add("opacity-50", "cursor-not-allowed");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.lang = appState.currentLang;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  micButton.addEventListener("click", () => {
    if (micButton.classList.contains("listening")) {
      recognition.stop();
    } else {
      try {
        recognition.start();
        micButton.classList.add("listening");
        voiceStatus.textContent =
          appState.translations[appState.currentLang].listening;
      } catch (error) {
        voiceStatus.textContent = appState.translations[
          appState.currentLang
        ].errorStart.replace("{message}", error.message);
        micButton.classList.remove("listening");
      }
    }
  });

  recognition.addEventListener("result", (e) => {
    const transcript = e.results[0][0].transcript.trim().toLowerCase();
    voiceStatus.textContent = appState.translations[
      appState.currentLang
    ].heard.replace("{transcript}", transcript);

    // Use the processVoiceCommand from appState
    if (
      appState.shoppingListFunctions &&
      appState.shoppingListFunctions.processVoiceCommand
    ) {
      appState.shoppingListFunctions.processVoiceCommand(transcript, appState);
    }
  });

  recognition.addEventListener("end", () => {
    micButton.classList.remove("listening");
    voiceStatus.textContent =
      appState.translations[appState.currentLang].pressToSpeak;
  });

  recognition.addEventListener("error", (e) => {
    micButton.classList.remove("listening");
    voiceStatus.textContent = appState.translations[
      appState.currentLang
    ].error.replace("{error}", e.error);
    console.error("Speech recognition error:", e.error);
  });

  languageSelect.addEventListener("change", () => {
    appState.currentLang = languageSelect.value;
    recognition.lang = appState.currentLang;

    // Use updateUI from appState
    if (appState.renderFunctions && appState.renderFunctions.updateUI) {
      appState.renderFunctions.updateUI(appState);
    }

    speakText(
      appState.translations[appState.currentLang].languageSet +
        languageSelect.options[languageSelect.selectedIndex].text,
      appState.currentLang
    );
  });
}
