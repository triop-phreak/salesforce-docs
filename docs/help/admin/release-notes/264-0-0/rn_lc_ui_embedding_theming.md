---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18f5cedaf8b2a2978150c9c4d5aead5de41f980e84b4536f3bfb3dc400cdfb66
title: Give Embedded Apps a Consistent Salesforce Look (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lc_ui_embedding_theming.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_ui_embedding_theming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb0fcc2103619e8321f179c49f723dd1ad56e32522cbc37fd84da8cdb793a04c
description: Salesforce passes styling values into your embedded app as CSS custom properties, so the app can match host colors, spacing, and other design values.
products:
  - Cross Cloud
release: "264"
---
# Give Embedded Apps a Consistent Salesforce Look (Generally Available)

Salesforce passes styling values into your embedded app as CSS custom properties, so the app can match host colors, spacing, and other design values.

**Where:** This change applies to Lightning Experience, Experience Cloud LWR and Aura sites, and the Salesforce mobile app in Enterprise, Performance, Unlimited, Developer, and Partner Developer editions hosted on Hyperforce where English is the default language.

**When:** This feature is available starting September 14, 2026.

**Who:** This change is for developers who build embedded apps and who can create Lightning web components.

**Why:** Make the embedded app feel like part of Salesforce instead of a separate, differently styled surface.

**How:** The host provides a set of CSS custom properties, or styling tokens, to the embedded app. Your app consumes those properties in its own styles to align with the Salesforce theme. Theming is limited to CSS custom properties and doesn't automatically restyle your app's components.