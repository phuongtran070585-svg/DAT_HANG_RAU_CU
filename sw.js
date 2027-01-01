// Service worker tối thiểu để trình duyệt cho phép cài như ứng dụng. Không lưu tạm gì cả, luôn lấy bản mới nhất.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
