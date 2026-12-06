# Gliiv Documentation

**Hello, Again.**
Bulk SMS for everyone in Rwanda.

This repository holds the source of the Gliiv documentation, live at **[gliiv.com/docs](https://www.gliiv.com/docs)**. Gliiv helps businesses, organizations and schools reach customers, members, students and whole communities across Rwanda in seconds, from the dashboard or through the developer API.

> This repository is maintained by the Gliiv team only.

## What's in here

- **Guides** – getting started, sending campaigns, scheduling and personalized messages
- **API reference** – [authentication](https://www.gliiv.com/docs/authentication), endpoints, errors and [rate limits](https://www.gliiv.com/docs/rate-limits)
- **Changelog** – what changed in each Gliiv release ([gliiv.com/docs/changelog](https://www.gliiv.com/docs/changelog))

Pages and navigation are set in `docs.json`. Images live in `images/`.

## Run the docs locally

The docs are built with [Mintlify](https://mintlify.com). Install the [Mintlify CLI](https://www.npmjs.com/package/mint):

```bash
npm i -g mint
```

Then run this from the root of the repo, where `docs.json` is:

```bash
mint dev
```

Open `http://localhost:3000` to preview your changes.

## Publishing

Changes pushed to the default branch go live at [gliiv.com/docs](https://www.gliiv.com/docs) automatically through the Mintlify GitHub app.

## Troubleshooting

- **The local preview won't start:** run `mint update` to get the latest CLI.
- **A page shows a 404:** make sure you're running `mint dev` from the folder that holds `docs.json`, and that the page is listed in it.
- **A page doesn't show in the sidebar:** add it to the navigation in `docs.json`.

## Links

- [Gliiv](https://www.gliiv.com/)
- [Documentation](https://www.gliiv.com/docs)
- [Changelog](https://www.gliiv.com/docs/changelog)
- [System status](https://status.gliiv.com/)
- [Contact us](https://www.gliiv.com/contact)

---

© Gliiv. All rights reserved.
