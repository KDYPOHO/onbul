import { initLang } from "../assets/i18n.js";
initLang();
import { voiceField } from "../assets/scenes.js";
import { applyLinks } from "../assets/links.js";
applyLinks("onmal");
voiceField(document.getElementById("wave"));
