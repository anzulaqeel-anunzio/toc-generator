# Awesome List TOC Generator

Navigation matters! Automatically generate a Table of Contents for your long Awesome List or README files, making it easy for users to jump to the sections they need.

## Features

-   **Deep Linking**: Generates GitHub-compatible anchor links.
-   **Depth Control**: Limit TOC depth (e.g., only H2 and H3).
-   **Injection**: Automatically injects TOC between `<!-- TOC -->` comments.

## Installation

```bash
npm install -g awesome-toc-generator
```

## Usage

Print TOC to console:

```bash
awesome-toc-generator README.md
```

Inject TOC into file:

```bash
awesome-toc-generator README.md --inject
```

## Injectable Mode

Place these markers in your markdown file:

```markdown
<!-- TOC -->
<!-- /TOC -->
```

Run with `--inject`, and the tool will fill the space between them.

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.
