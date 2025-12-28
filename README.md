# ExHentai Cookie Injector 🍪

> A lightweight Chrome extension that automatically injects your ExHentai cookies when accessing the site, solving the "Sad Panda" or empty page issue.

![Version](https://img.shields.io/badge/version-1.0-blue.svg)
![Chrome](https://img.shields.io/badge/Chrome-Extension-green.svg)
![License](https://img.shields.io/badge/license-MIT-lightgrey.svg)

## 📖 Overview

Accessing [exhentai.org](https://exhentai.org) requires specific cookies (`igneous`, `ipb_member_id`, `ipb_pass_hash`). When these are missing or expired, you might encounter an empty white page or the famous "Sad Panda".

This extension automates the fix:
1.  **Detects** if the ExHentai page loads with no content.
2.  **Injects** your pre-configured cookies securely.
3.  **Reloads** the page automatically.
4.  **Notifies** you with a subtle toast message upon success.

## 🚀 Installation

Since this extension works with sensitive user cookies, it is designed to be side-loaded manually rather than installed from the Web Store.

### Prerequisites

- Google Chrome (or any Chromium-based browser like Edge, Brave).
- Your valid ExHentai cookies.

### Steps

1.  **Clone or Download** this repository.
    ```bash
    git clone https://github.com/example/exhentai-cookie-injector.git
    ```
2.  **Configure your cookies** (See [Configuration](#-configuration) below).
3.  Open Chrome and go to `chrome://extensions`.
4.  Enable **Developer mode** (toggle in the top-right corner).
5.  Click **Load unpacked**.
6.  Select the root folder of this repository.

## ⚙️ Configuration

Before using the extension, you must provide your own cookies.

1.  Locate `cookies.json.template` in the root folder.
2.  Copy it and rename the copy to `cookies.json`.
3.  Open `cookies.json` with any text editor.
4.  Fill in your cookie values (You can find these in your browser's DevTools > Application > Cookies while logged into e-hentai.org / exhentai.org).

**Example `cookies.json`:**

```json
[
  {
    "name": "ipb_member_id",
    "value": "123"
  },
  {
    "name": "ipb_pass_hash",
    "value": "abc123"
  },
  {
    "name": "igneous",
    "value": "def456"
  }
]
```

> [!IMPORTANT]
> **Never share your `cookies.json` file.** It contains your session credentials which allow access to your account.

## 🔒 Privacy Policy

This extension operates **100% locally** on your device.

-   **No Data Collection**: No cookies, credentials, or browsing history are sent to any external server.
-   **Local Operation**: All logic (injecting cookies, reloading) happens within your browser.
-   **Open Source**: The code is fully open source, so you can verify the safety of the implementation yourself.

## 🛠 Usage

1.  Open `https://exhentai.org`.
2.  If your session is lost (white page), the extension will kick in.
3.  Wait a moment for the page to reload.
4.  A green toast notification "Cookies injected successfully!" will appear.
5.  Enjoy browsing.

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improvements (e.g., Firefox support, options UI), feel free to open an issue or pull request.

## 📄 License

This project is open-sourced under the [MIT command](LICENSE).
