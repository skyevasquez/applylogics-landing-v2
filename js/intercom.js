/* Intercom Messenger (chat bubble). Paste the workspace App ID from
   Intercom → Settings → Installation → Web. Left empty, nothing loads. */
const INTERCOM_APP_ID = "yh3ewtrb";
/* US workspaces: api-iam.intercom.io · EU: api-iam.eu.intercom.io · AU: api-iam.au.intercom.io */
const INTERCOM_API_BASE = "https://api-iam.intercom.io";

(function () {
  if (!INTERCOM_APP_ID) return;
  var w = window;
  w.intercomSettings = { api_base: INTERCOM_API_BASE, app_id: INTERCOM_APP_ID };
  var ic = w.Intercom;
  if (typeof ic === "function") {
    ic("reattach_activator");
    ic("update", w.intercomSettings);
    return;
  }
  var i = function () { i.c(arguments); };
  i.q = [];
  i.c = function (args) { i.q.push(args); };
  w.Intercom = i;
  /* Boot only after a real visitor interacts. Crawlers and headless scrapers
     that never scroll, tap or type don't load the Messenger, so they create no
     Intercom visitors or conversations. This is friction, not a lock: bots that
     fake input still get through, so pair it with Intercom's own settings. */
  /* "click" covers assistive tech and voice control, which can click with no
     pointer or key event before it. */
  var events = ["pointerdown", "keydown", "touchstart", "click", "scroll", "wheel"];
  var loaded = false;
  var load = function () {
    if (loaded) return;
    loaded = true;
    events.forEach(function (e) { w.removeEventListener(e, load, true); });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://widget.intercom.io/widget/" + INTERCOM_APP_ID;
    document.head.appendChild(s);
  };
  /* This script is deferred, so a visitor may already have tapped, typed or
     scrolled before it ran. Those events are gone; check for their traces. */
  var activation = navigator.userActivation;
  if ((activation && activation.hasBeenActive) || w.scrollY > 0) {
    load();
    return;
  }
  events.forEach(function (e) {
    w.addEventListener(e, load, { capture: true, passive: true });
  });
})();
