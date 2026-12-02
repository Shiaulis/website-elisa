# Brand Guide

Visual tokens for Elisa's personal website, defined in [src/styles/global.css](src/styles/global.css).

## Palette

Colors adapt automatically to the visitor's OS light/dark preference.

| Role | Token | Light mode | Dark mode |
| --- | --- | --- | --- |
| Page background | `--bg-color` | `#fafaf8` | `#16181c` |
| Card / surface | `--surface-color` | `#f0efe9` | `#202329` |
| Primary text | `--text-color` | `#1a1b1e` | `#f2f2ef` |
| Muted text | `--muted-color` | `#555860` | `#a6abb4` |
| Accent / links | `--accent-color` | `#1f5f4a` | `#7ad3b3` |
| Borders | `--border-color` | `#c8c7bf` | `#353942` |

Every text color must meet WCAG AA (`>= 4.5:1` contrast) on both `--bg-color` and `--surface-color` in both themes.

## Typography

- **UI & headings:** Plus Jakarta Sans (`400`–`700`), self-hosted via Astro Fonts API.
- **Long-form writing:** Source Serif 4 (`400`, `700`, normal and italic) inside `.prose`, self-hosted via Astro Fonts API.
