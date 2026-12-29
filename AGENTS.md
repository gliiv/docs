> **First-time setup**: Customize this file for your project. Prompt the user to customize this file for their project.
> For Mintlify product knowledge (components, configuration, writing standards),
> install the Mintlify skill: `npx skills add https://mintlify.com/docs`

# Documentation project instructions

## About this project

- Documentation for **Gliiv**, a bulk SMS platform for businesses, organizations and schools in Rwanda. Live at https://www.gliiv.com/docs
- Audience: non-technical dashboard users (Guides tab) and developers using the API (API Reference tab)
- Built on [Mintlify](https://mintlify.com). Pages are MDX files with YAML frontmatter
- Configuration, navigation, fonts, colors and variables live in `docs.json`. Global CSS lives in `style.css`
- Every new page must be added to `navigation` in `docs.json`
- Pushes to `main` publish automatically through the Mintlify GitHub app
- Run `mint dev` to preview locally and `mint broken-links` to check links
- Only the Gliiv team maintains this repo

## Structure

- **Guides**: `index`, `quickstart`, `create-campaign`, `changelog`
- **API Reference**: `authentication`, `errors`, `rate-limits`, `list-senders`, `get-sender`, `send-sms`
- Images go in `images/`, logos in `logo/`
- API base URL is the `api_url` variable in `docs.json`. Don't hardcode it in prose where the variable works

## Terminology

- Use "sender" (sender ID) for the name that appears as the message source
- Use "campaign" for messages created and scheduled in the dashboard
- The API sends immediately and can't schedule. Scheduling is dashboard-only (campaigns)
- Product name is "Gliiv" (capital G) in prose, `gliiv` only in URLs and code

## Style preferences

- Use active voice and second person ("you")
- Keep sentences concise: one idea per sentence
- Use sentence case for headings
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, and code references
- Every page needs `title`, `description`, and SEO fields (`og:title`, `keywords`) in frontmatter, as the existing pages do
- Update `changelog.mdx` when documenting a release or behavior change

## Design conventions

- The Gliiv app is the visual reference. These docs should look and feel like it
- Radius: the app uses `0.2rem` everywhere, so apply it to all components, including new ones
- Put global styling in `style.css`, not inline in MDX
- Brand settings (primary color `#415a77`, NunitoSans fonts, logo) live in `docs.json`
- Light mode only (`appearance.strict`)
- When adding or changing UI-related styling, check it against the Gliiv app first and ask if unsure

## Content boundaries

- Document only public dashboard features and the public API
- Don't document internal admin features, internal endpoints, or unreleased work
- Never include real API keys, phone numbers or customer data in examples. Use placeholders
