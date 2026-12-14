async function registerSW() {
  if (!("serviceWorker" in navigator)) throw new Error("This browser does not support service workers.");
  if (!window.isSecureContext) throw new Error("Prism needs HTTPS, or localhost, to enable browsing.");
  if (!self.__scramjet$config?.prefix) throw new Error("Scramjet configuration did not load.");
  return navigator.serviceWorker.register("/scramjet/sw.js", { scope: "/scramjet/" });
}
