importScripts("https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyC_kRUAmKIFQwWK0Xrr8PeebnQbWGauu34",
  authDomain: "wash-a7ef9.firebaseapp.com",
  projectId: "wash-a7ef9",
  storageBucket: "wash-a7ef9.firebasestorage.app",
  messagingSenderId: "244309029995",
  appId: "1:244309029995:web:b5cb0534edce26aac3ed2e"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  console.log("[service-worker] Received background message", payload);
  const notification = payload.notification || {};
  const notificationTitle = notification.title || "طلب غسيل جديد";
  const notificationOptions = {
    body: notification.body || "يوجد حجز جديد في نظام لمعة.",
    icon: "https://i.ibb.co/k2wtWBrW/unnamed.jpg",
    badge: "https://i.ibb.co/k2wtWBrW/unnamed.jpg"
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

self.addEventListener("notificationclick", function(event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if (client.url.includes("admin.html") && "focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow("admin.html");
      }
    })
  );
});
