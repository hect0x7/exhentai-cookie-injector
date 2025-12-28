// content.js
console.log("ExHentai Cookie Injector: Content script loaded.");

function checkAndInject() {
    // Check for the injection flag from the previous reload
    if (sessionStorage.getItem('exh_cookie_injected') === 'true') {
        console.log("ExHentai Cookie Injector: Detected reload after injection. Showing success message.");
        showToast("Cookies injected successfully!", "success");
        sessionStorage.removeItem('exh_cookie_injected');
        return; // Stop further checks if we just reloaded successfully
    }

    const bodyText = document.body.innerText.trim();

    if (bodyText.length === 0) {
        console.log("ExHentai Cookie Injector: Page detected as empty. Requesting cookie injection...");

        chrome.runtime.sendMessage({ action: "inject_cookies" }, (response) => {
            if (response && response.status === "success") {
                console.log("ExHentai Cookie Injector: Cookies injected successfully. Reloading...");
                // Set a flag to show the toast after reload
                sessionStorage.setItem('exh_cookie_injected', 'true');
                window.location.reload();
            } else {
                console.error("ExHentai Cookie Injector: Failed to inject cookies.", response);
                showToast("Failed to inject cookies. Check extension config.", "error");
            }
        });
    }
}

function showToast(message, type = 'success') {
    // Remove existing toast if any
    const existing = document.getElementById('exh-injector-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'exh-injector-toast';
    toast.textContent = message;

    // Styles
    const style = toast.style;
    style.position = 'fixed';
    style.top = '20px';
    style.right = '20px';
    style.padding = '12px 24px';
    style.borderRadius = '8px';
    style.fontFamily = 'Arial, sans-serif';
    style.fontSize = '14px';
    style.zIndex = '999999';
    style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    style.opacity = '0';
    style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    style.transform = 'translateY(-20px)';

    // Theme colors
    if (type === 'success') {
        style.backgroundColor = '#4caf50'; // Green
        style.color = '#ffffff';
    } else {
        style.backgroundColor = '#f44336'; // Red
        style.color = '#ffffff';
    }

    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        style.opacity = '1';
        style.transform = 'translateY(0)';
    });

    // Auto remove after 3 seconds
    setTimeout(() => {
        style.opacity = '0';
        style.transform = 'translateY(-20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", checkAndInject);
} else {
    checkAndInject();
}
