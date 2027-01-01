---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d003b70aa0b441aa90255ab121fea1b9f361d75fefa30f224630f1dd08c30170
title: Use Programmatic Anchor Clicks for Same-Origin URLs - Disabled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lws_prog_click.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lws_prog_click.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9aeb900e7359217c66cebfb373c41b971c08b6f4118fcce6e34ad0470301a79
description: When Lightning Web Security (LWS) is enabled, opening the same-origin Salesforce URLs in a new tab via window.open(url), or with window.open(URL, '_blank') throws a LockerSecurityError. Replace these calls with a detached programmatic anchor click to safely handle same-origin navigation and downloads.
products:
  - Cross Cloud
release: "264"
---
# Use Programmatic Anchor Clicks for Same-Origin URLs - Disabled

When Lightning Web Security (LWS) is enabled, opening the same-origin Salesforce URLs in a new tab via `window.open(url)`, or with `window.open(URL, '_blank')` throws a `LockerSecurityError`. Replace these calls with a detached programmatic anchor click to safely handle same-origin navigation and downloads.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_important.png)

Important This `window.open()` security change is rolled back and remains disabled for upcoming releases while a revised approach is evaluated. No customer action is required and the existing functionality is unaffected. Advance notice precedes future changes.

**Where:** This change applies to Lightning Web Security (LWS).

**Why:** Attempting to open same-origin Salesforce URLs in a new tab using `window.open(URL)` , or with `window.open(URL, '_blank')` throws a `LockerSecurityError`.

**How:**To perform same-origin downloads or open same-origin links in a new tab, replace `window.open()` calls with a programmatically created, detached `a` element.

```java
const a = document.createElement('a');
      a.href = url;              // Clears the href denylist (e.g., /apex/...)
      a.target = '_blank';       // Use '_blank' for new tab or omit for same tab
      a.rel = 'noopener noreferrer';
      a.click();                 // Keep detached; DO NOT append to body or head
```

If you need to navigate within the same tab, you can set `a.target` to `'_top'`, `'_self'`, or `'_parent'`, or continue using `window.open(url, '_top')`.