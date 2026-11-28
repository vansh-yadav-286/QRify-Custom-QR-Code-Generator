# QRify — Custom QR Code Generator

A responsive QR code generator built with HTML, CSS, and Vanilla JavaScript. Create QR codes for text and website URLs, customize their appearance, and revisit previous generations.

## Features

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

## Technologies

- **HTML5** for semantic structure, form controls, and images.
- **CSS3** for theme variables, Grid, Flexbox, transitions, and media queries.
- **Vanilla JavaScript** for form handling, DOM updates, events, and browser storage.
- **QRserver image service** for QR code generation through an image element's `src` attribute.

The project runs directly in the browser without a package installation or build step.

## Run locally

1. Download the repository or clone it.
2. Open `index.html` in a modern browser.
3. Keep an internet connection available for QR image generation.

A static development server can also serve the files. Browser behavior for localStorage on directly opened files can vary, so use a consistent address when checking saved history.

## Usage

1. Enter text or a website URL. Include `https://` for a website link that scanners can recognize as a web address.
2. Choose an image size and colors. Use a dark foreground and a light background for readability.
3. Select **Generate QR Code** and wait for the preview.
4. Scan the image with a phone camera or QR scanner to check its content.
5. Use **Regenerate** in history to restore a code and its settings.

**Reset** restores the form defaults and clears the preview. **Delete** removes one history entry. **Clear History** removes all saved entries.

## Project structure

```text
index.html   Page structure and form controls
style.css    Layout, colors, themes, and responsive styles
app.js       Generation, validation, history, and theme handling
README.md    Project documentation
```

## How it works

The form submission handler reads and validates the input. JavaScript encodes the content with `encodeURIComponent()` and combines it with the selected size and colors to build a QRserver image URL. Assigning this URL to an image's `src` makes the browser request the QR image.

The image's `load` event displays the preview and saves the generation settings. Its `error` event displays a connection or service error. A reference to the current image prevents an older request from updating the preview after Reset or a newer generation.

History stores text, size, and colors as JSON under `qrify.history`. The theme is stored under `qrify.theme`. Regenerating a history entry restores its controls without adding a duplicate history entry.

## Privacy and limitations

- Submitted content is sent to `api.qrserver.com` to create the image. History thumbnails also request images from that service.
- History stores the original content and settings in this browser. Clearing browser storage removes the saved history and theme.
- History stores settings rather than offline image files. Generation and history thumbnails depend on the external service and internet access.
- Identical colors are rejected, but other low-contrast color combinations can still be difficult to scan. Check customized codes with a scanner before sharing them.
- Storage restrictions or a full browser storage quota can prevent persistence. The application displays a storage warning when a write fails.

## License

See the repository's [LICENSE](LICENSE) file for its Apache License 2.0 terms.
