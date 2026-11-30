
import { useEffect } from "react";

export default function usePagePreload() {
    useEffect(() => {
        let cancelled = false;
        let scanTimer;

        const trackedImages = new Set();
        const pendingImages = new Set();

        const trackImage = (src) => {
            if (!src || trackedImages.has(src)) return;

            trackedImages.add(src);

            const promise = new Promise((resolve) => {
                const image = new Image();

                const finish = () => resolve();

                image.onload = finish;
                image.onerror = finish;

                image.src = src;

                if (image.complete) {
                    finish();
                }
            });

            pendingImages.add(promise);

            promise.then(() => {
                pendingImages.delete(promise);
            });
        };

        const scanPageImages = () => {
            document.querySelectorAll("img").forEach((img) => {
                img.loading = "eager";

                trackImage(img.currentSrc || img.src);
            });

            document.querySelectorAll("*").forEach((element) => {
                const backgroundImage =
                    window.getComputedStyle(element).backgroundImage;

                if (!backgroundImage || backgroundImage === "none") {
                    return;
                }

                const matches = backgroundImage.match(
                    /url\(["']?(.*?)["']?\)/g
                );

                matches?.forEach((url) => {
                    const src = url
                        .replace(/^url\(["']?/, "")
                        .replace(/["']?\)$/, "");

                    trackImage(src);
                });
            });

            clearTimeout(scanTimer);

            scanTimer = window.setTimeout(async () => {
                await Promise.all([...pendingImages]);

                if (cancelled) return;

                window.__APP_CRITICAL_READY__ = true;

                window.dispatchEvent(
                    new Event("app:critical-content-ready")
                );
            }, 300);
        };

        const observer = new MutationObserver(() => {
            scanPageImages();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["src", "srcset", "style"],
        });

        scanPageImages();

        return () => {
            cancelled = true;
            observer.disconnect();
            clearTimeout(scanTimer);
        };
    }, []);
}
