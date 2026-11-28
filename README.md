<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:151421,100:6740d8&amp;height=180&amp;section=header&amp;text=QRify&amp;fontSize=62&amp;fontColor=FFFFFF&amp;animation=twinkling&amp;fontAlignY=38" width="100%" alt="QRify — custom QR code generator">
</p>

<h1 align="center">QRify · Custom QR Code Generator</h1>

<p align="center"><strong>Make your content scannable. Make the code your own.</strong></p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Inter&amp;weight=600&amp;size=20&amp;duration=3000&amp;pause=1400&amp;color=9470E8&amp;center=true&amp;vCenter=true&amp;width=520&amp;height=50&amp;lines=Turn+Anything+Into+a+QR+Code;Your+text.+Your+colors.+Your+QR." width="520" alt="Turn Anything Into a QR Code. Your text. Your colors. Your QR.">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&amp;logo=html5&amp;logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&amp;logo=css&amp;logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-211B39?style=flat-square&amp;logo=javascript&amp;logoColor=F7DF1E" alt="Vanilla JavaScript">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-6740D8?style=flat-square" alt="License — Apache 2.0"></a>
  <a href="https://github.com/vansh-yadav-286/QRify-Custom-QR-Code-Generator"><img src="https://img.shields.io/badge/Source-GitHub-211B39?style=flat-square&amp;logo=github&amp;logoColor=white" alt="View source repository on GitHub"></a>
</p>

<p align="center">
  <a href="#overview">Overview</a> · <a href="#features">Features</a> · <a href="#demo">Demo</a> · <a href="#setup">Setup</a> · <a href="#architecture">Architecture</a> · <a href="#contributing">Contributing</a>
</p>

<a id="overview"></a>
## ✦ Overview

QRify turns text and website URLs into customizable QR code images. A two-column workspace pairs the form with a dedicated preview, while saved history makes previous codes easy to revisit.

Built as a college-level frontend project, its source demonstrates semantic HTML, responsive CSS, DOM manipulation, form events, and localStorage. The interface uses a navy and violet palette with light and dark themes.

**Open `index.html` to get started.** The project runs in a modern browser without a package installation or build step. QR image generation requires an internet connection.

<a id="features"></a>
## ✨ Features

- Generate QR code images for text and URLs with up to 500 characters.
- Choose 200 × 200, 300 × 300, or 500 × 500 pixel images.
- Customize foreground and background colors.
- View loading, success, and image-service error messages.
- Validate empty input and identical foreground/background colors.
- Reset the form and preview.
- Save successfully generated code settings in localStorage.
- Regenerate or delete individual history items and clear all history.
- Toggle light and dark themes with a saved preference.
- Use a responsive layout on desktop, tablet, and mobile.

<a id="demo"></a>
## 🖼️ Try the workflow

The repository currently contains no screenshots or recorded GIF demonstrations. This walkthrough uses the existing interface and can be reproduced locally.

1. Open `index.html` and enter `https://example.com`.
2. Keep **300 × 300 px**, foreground **#211B39**, and background **#FFFFFF**.
3. Select **Generate QR Code** and wait for the ready message.
4. Scan the preview using a phone camera or QR scanner to check the content.
5. Find the saved entry in **Generation history** and select **Regenerate** to restore its settings.
6. Toggle the theme, then reload the page to check the saved preference.

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=rect&amp;color=0:151421,100:6740d8&amp;height=28&amp;text=CREATE%20%C2%B7%20CUSTOMIZE%20%C2%B7%20SCAN&amp;fontSize=12&amp;fontColor=FFFFFF&amp;animation=twinkling" width="100%" alt="">
</p>

## 🧰 Technology stack

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=html,css,js&amp;theme=dark">
    <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=html,css,js&amp;theme=light">
    <img src="https://skillicons.dev/icons?i=html,css,js&amp;theme=dark" width="180" alt="HTML, CSS, and JavaScript">
  </picture>
</p>

| Technology | Role in QRify |
| --- | --- |
| HTML5 | Semantic sections, forms, color inputs, size selector, and image preview. |
| CSS3 | Theme variables, Grid, Flexbox, transitions, and responsive media queries. |
| Vanilla JavaScript | Validation, image events, DOM updates, history controls, and theme handling. |
| localStorage | Browser persistence for generation settings and theme preference. |
| QRserver image service | Generates QR images requested through an image element's `src` attribute. |

<a id="setup"></a>
## 🚀 Installation and setup

1. Download this repository using **Code → Download ZIP**, then extract it.
2. Open `index.html` in a modern browser.
3. Keep an internet connection available for QR image generation.

A static development server can also serve the files. Browser behavior for localStorage on directly opened files can vary, so use a consistent address when checking saved history.

## 🎯 Usage examples

| Input | Intended content |
| --- | --- |
| `https://example.com` | A website link. Include `https://` so scanners can recognize a web address. |
| `Welcome to our college exhibition!` | A short text message. |

1. Enter text or a website URL. Include `https://` for a website link that scanners can recognize as a web address.
2. Choose an image size and colors. Use a dark foreground and a light background for readability.
3. Select **Generate QR Code** and wait for the preview.
4. Scan the image with a phone camera or QR scanner to check its content.
5. Use **Regenerate** in history to restore a code and its settings.

**Reset** restores the form defaults and clears the preview. **Delete** removes one history entry. **Clear History** removes all saved entries.

## 📁 Project structure

```text
QRify-Custom-QR-Code-Generator/
├── index.html    # Page structure and form controls
├── style.css     # Layout, colors, themes, and responsive styles
├── app.js        # Generation, validation, history, and theme handling
├── README.md     # Project documentation
└── LICENSE       # Apache License 2.0
```

<a id="architecture"></a>
## 🧭 How it works

```mermaid
flowchart TD
    A[Text or URL, size, and colors] --> B[Form validation]
    B -->|Valid| C[Build encoded QRserver image URL]
    B -->|Invalid| D[Show validation feedback]
    C --> E[Assign image src]
    E --> F[QRserver image service]
    F -->|Image loads| G[Display QR preview]
    F -->|Image fails| H[Show service error]
    G --> I[Save new generation settings]
    I --> J[(Browser localStorage)]
    J --> K[Render history]
    K -->|Regenerate| C
    L[Theme toggle] --> J
```

The form submission handler reads and validates the input. JavaScript encodes the content with `encodeURIComponent()` and combines it with the selected size and colors to build a QRserver image URL. Assigning this URL to an image's `src` makes the browser request the QR image.

The image's `load` event displays the preview and saves the generation settings. Its `error` event displays a connection or service error. A reference to the current image prevents an older request from updating the preview after Reset or a newer generation.

History stores text, size, and colors as JSON under `qrify.history`. The theme is stored under `qrify.theme`. Regenerating a history entry restores its controls without adding a duplicate history entry.

## 🔒 Privacy and limitations

- Submitted content is sent to `api.qrserver.com` to create the image. History thumbnails also request images from that service.
- History stores the original content and settings in this browser. Clearing browser storage removes the saved history and theme.
- History stores settings rather than offline image files. Generation and history thumbnails depend on the external service and internet access.
- Identical colors are rejected, but other low-contrast color combinations can still be difficult to scan. Check customized codes with a scanner before sharing them.
- Storage restrictions or a full browser storage quota can prevent persistence. The application displays a storage warning when a write fails.

## 🗺️ Roadmap

The following are proposed improvements, with no release dates assigned.

- [ ] Add genuine desktop and mobile screenshots and a short workflow recording.
- [ ] Provide color-contrast guidance before generation.
- [ ] Improve feedback for history thumbnails that fail to load.

<a id="contributing"></a>
## 🤝 Contributing

Bug reports and focused improvements are welcome. Describe the current behavior, expected result, browser, and steps to reproduce in an issue. For a code contribution, explain the change in a pull request and include screenshots when it changes the interface.

Keep contributions aligned with the project's educational scope using readable HTML, CSS, and Vanilla JavaScript. Check generation, validation, reset, history controls, theme persistence, and the mobile layout when your changes affect those behaviors. Update this README when documented behavior changes.

## 📄 License

See the repository's [LICENSE](LICENSE) file for its Apache License 2.0 terms.

<details>
<summary>README visuals and accessibility</summary>

The header, divider, and footer use [Capsule Render](https://github.com/kyechan99/capsule-render). The typing introduction uses [Readme Typing SVG](https://github.com/DenverCoder1/readme-typing-svg). Badges use [Shields.io](https://shields.io), and technology icons use [Skill Icons](https://skillicons.dev).

These decorative images depend on external services. The project title, instructions, and feature descriptions remain available as text. Informative images have alternative text, the divider is decorative, and the technology icons adapt to the reader's preferred color scheme. GitHub controls rendering and animation playback.

</details>

<p align="center"><a href="#overview">Back to overview</a></p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:151421,100:6740d8&amp;height=110&amp;section=footer&amp;text=Create.%20Customize.%20Scan.&amp;fontSize=20&amp;fontColor=FFFFFF&amp;fontAlignY=75&amp;animation=twinkling" width="100%" alt="Create. Customize. Scan.">
</p>
