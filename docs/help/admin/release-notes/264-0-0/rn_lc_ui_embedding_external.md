---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf8ace2e3abb46a8c70ccaa7c1c8036ad87d50ba0970ab1c7efd0932d57a7d77
title: Embed External Web Apps with Salesforce Microfrontend (UI Embedding) (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lc_ui_embedding_external.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_ui_embedding_external.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f578a45180a68f8c2d1d047f55fdd44508d6a9e6c4119fe936a0a1763508972
description: Embed an external web app directly in a Salesforce page instead of sending users to a separate tab or window. Salesforce hosts your app in a secure, sandboxed iframe with the lightning-ui-embedding base component and exchanges data, styling, and events over a supported protocol. This feature is now generally available.
products:
  - Cross Cloud
release: "264"
---
# Embed External Web Apps with Salesforce Microfrontend (UI Embedding) (Generally Available)

Embed an external web app directly in a Salesforce page instead of sending users to a separate tab or window. Salesforce hosts your app in a secure, sandboxed iframe with the lightning-ui-embedding base component and exchanges data, styling, and events over a supported protocol. This feature is now generally available.

**Where:** This change applies to Lightning Experience, Experience Cloud LWR and Aura sites, and the Salesforce mobile app in Enterprise, Performance, Unlimited, Developer, and Partner Developer editions hosted on Hyperforce where English is the default language.

**When:** This feature is available starting September 14, 2026.

**Who:** This change is for developers who build and host their own web apps and who can create Lightning web components and edit Lightning pages or Experience Cloud sites.

**Why:** Reuse an app that you already built and host, without rewriting it as a Lightning web component. The embedded app runs in a sandboxed iframe and communicates with Salesforce over a versioned protocol, so it can read UI state, match the Salesforce theme, resize to fit its content, warn users about unsaved changes, and stay accessible.

**How:** From Setup, add your app's origin to your Trusted URLs for inline frames. Create a Lightning web component that renders `lightning-ui-embedding` and set the required `src` attribute to your app's URL. Then add the component to a Lightning page or Experience Cloud site. Your app can connect with or without the Salesforce platform SDK.

#### See Also

- [_Salesforce Microfrontend (UI Embedding) Developer Guide_: Get Started](https://developer.salesforce.com/docs/platform/microfrontend/guide/get-started.html)