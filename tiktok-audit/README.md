# TikTok Account Audit · 002
[Try it locally in your browser](https://gtmegan.com/tiktok-audit/) · [Synthetic sample](template.csv)

One account per UTF-8 CSV. Supply a stable video ID or topic plus views. Use raw seconds and percentage points (12 or 12%). Pick one consistent reporting window. No login, analytics tracking or server upload. For offline use serve this directory locally or run Node 18+ with `node audit.js template.csv`.

The browser reports post medians and valid counts, rankings and top-post concentration. Engagement excludes saves. Zero views have no conversion or engagement rate. Abbreviated counts are approximate. Lifetime counts cannot reconstruct a rolling year. Rows without IDs cannot be reliably deduplicated. Review coverage before comparing paid and organic performance.

For a full audit, pair the summary with authorized Studio exports for Overview, Content, Viewers and Followers. Record dates and timezone, compare like-for-like cohorts and test one variable at a time. Avoid sending identifiable exports to third parties.
