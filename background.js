// background.js

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "inject_cookies") {
        injectCookies().then(() => {
            sendResponse({ status: "success" });
        }).catch((error) => {
            console.error("Cookie injection failed:", error);
            sendResponse({ status: "error", message: error.message });
        });
        return true; // Keep the message channel open for async response
    }
});

async function injectCookies() {
    console.log("Starting cookie injection...");

    try {
        const response = await fetch(chrome.runtime.getURL('cookies.json'));
        if (!response.ok) {
            throw new Error('Failed to load cookies.json');
        }
        const cookiesConfig = await response.json();

        // Default cookie properties that apply to all
        const defaults = {
            url: "https://exhentai.org",
            domain: ".exhentai.org",
            path: "/",
            secure: true,
            httpOnly: true,
            expirationDate: (new Date().getTime() / 1000) + 31536000 // 1 year
        };

        for (const cookieItem of cookiesConfig) {
            // Skip placeholders or empty values if any
            if (!cookieItem.value || cookieItem.value.includes("REPLACE")) {
                console.warn(`Skipping cookie ${cookieItem.name} due to placeholder value.`);
                continue;
            }

            const cookieDetails = {
                ...defaults,
                name: cookieItem.name,
                value: cookieItem.value
            };

            await chrome.cookies.set(cookieDetails);
            console.log(`Set cookie: ${cookieItem.name}`);
        }
        console.log("All cookies injected.");

    } catch (e) {
        console.error("Error reading cookies.json or setting cookies:", e);
        throw e;
    }
}
