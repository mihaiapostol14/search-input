# Search Input

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Font Awesome](https://img.shields.io/badge/Font_Awesome-6.7.2-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)](https://fontawesome.com/)

## Overview

Search Input is a lightweight, responsive search component built with vanilla HTML, CSS, and JavaScript. It includes a dark theme, a search submit button, automatic sentence-case formatting, and a global keyboard shortcut for quickly accessing the search field.

## Preview

![Search Input Preview](https://github.com/mihaiapostol14/search-input/blob/0cda7c711b78003a55b9020de006b69c1824b802/assets/preview.png)

## Features

- Semantic search form with a labeled search field and submit button.
- Live sentence-case formatting: the first character is uppercased and all remaining characters are lowercased as the user types. The current text selection/caret position is preserved.
- `Ctrl+K` (Windows/Linux) or `⌘+K` (macOS) focuses the search field and selects its contents, making it quicker to search without navigating to the field first.
- Responsive, centered layout with a dark color scheme and a visible focus treatment around the search form.
- No framework or external JavaScript dependency. Font Awesome 6.7.2 is loaded from its CDN for the search icon.

## Keyboard shortcut

Press **Ctrl+K** on Windows or Linux, or **⌘+K** on macOS, to focus the search field and select any existing query. Type a replacement query or start entering a new one. The shortcut is handled on the document, so it can also be used while focus is elsewhere on the page.

The shortcut is implemented directly in `js/script.js`; there is no configuration API or alternate key binding. The script looks for the first element with the `.search-input` class. When the shortcut is handled, it prevents the browser's default action, then focuses and selects the search input.

To avoid disrupting text entry, the shortcut is ignored while focus is in a *different* `<input>`, `<textarea>`, or `[contenteditable]` element. In that case the component does not prevent the browser's default shortcut behavior. Pressing the shortcut while the search field itself is focused still selects its contents.

Some browsers or operating systems may reserve `Ctrl+K`/`⌘+K` for a native action. The component calls `preventDefault()` when its key handler receives the shortcut outside another editable field, but browser and system-level handling can vary.

## Usage

Clone the repository and open `html/index.html` in a browser:

```bash
git clone https://github.com/mihaiapostol14/search-input.git
cd search-input
```

The page uses the `.search-input` class to identify the field for formatting and shortcut activation. Keep that class on the search field when adapting the markup. For example, typing `hELLO wORLD` is displayed as `Hello world`; pressing the shortcut afterward focuses the field and selects `Hello world` so it can be replaced.

## Design and implementation

- **Markup:** `html/index.html` contains the search form, required search field, and submit button.
- **Styles:** `css/style.css` provides the dark theme, responsive flex layout, and `:focus-within` highlight. The search container is capped at 320px.
- **Behavior:** `js/script.js` initializes when the document is ready, formats input, and installs the global shortcut handler.
- **Icon:** Font Awesome Free 6.7.2 CSS is included from cdnjs.

## Project structure

```text
search-input/
├── html/
│   └── index.html        # Search form markup
├── css/
│   └── style.css         # Component styles
├── js/
│   └── script.js         # Formatting and shortcut behavior
├── assets/
│   └── preview.png       # Component preview
└── README.md
```

## Author

[Mihai Apostol](https://github.com/mihaiapostol14)
