---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06331646f362cd9f9bf129e4f1b88dee15492de0400cdfd0e04d99919850669b
title: Show an Embedded App in the User's Language (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lc_ui_embedding_localization.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_ui_embedding_localization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c7d3c21fcfa1338ae83cc5aaf01a857ce44df5f96c3fb8701b5f1214da5a6fd
description: The Salesforce host passes its locale to your embedded app, so the app can render its interface in the Salesforce user's language.
products:
  - Cross Cloud
release: "264"
---
# Show an Embedded App in the User's Language (Generally Available)

The Salesforce host passes its locale to your embedded app, so the app can render its interface in the Salesforce user's language.

**Where:** This change applies to Lightning Experience, Experience Cloud LWR and Aura sites, and the Salesforce mobile app in Enterprise, Performance, Unlimited, Developer, and Partner Developer editions hosted on Hyperforce where English is the default language.

**When:** This feature is available starting September 14, 2026.

**Who:** This change is for developers who build embedded apps and who can create Lightning web components.

**Why:** Give users a consistent experience by showing the embedded app in the same language as the rest of Salesforce.

**How:** Salesforce dispatches the host locale to the embedded app through a custom event. Your app reads the locale and renders its own interface in that language. Localizing your app's content and labels remains your app's responsibility.