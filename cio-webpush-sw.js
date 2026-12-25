const trackUrl = new URL(self.location.href).searchParams.get("track");
const isEu = trackUrl && new URL(trackUrl).hostname === "track-eu.customer.io";
const customerIoHost = isEu ? "https://cdp-eu.customer.io" : "https://cdp.customer.io";
importScripts(`${customerIoHost}/v1/analytics-js/cio-webpush-sw.js`);
