var assets = [
    "index.html",
    "app.js",
]

self.addEventListener("install", function(installEvent) {
    installEvent.waituntil(
        caches.open("test-pwa").then(function(cache) {
            cache.addAll(assets)
        })
    )
})

self.addEventListener("fetch", function(fetchEvent) {
    fetchEvent.respondWith(
        caches.match(fetchEvent.request).then(function(res) {
            return res || fetch(fetchEvent.request)
        })
    )
})
