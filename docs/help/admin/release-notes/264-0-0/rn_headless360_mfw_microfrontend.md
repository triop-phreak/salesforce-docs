---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ef7b39ec46b0bafe830544182f19e7d0038b58d97841ca33495f9c4247b4442
title: Embed Your Multi-Framework App as a Microfrontend
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_headless360_mfw_microfrontend.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mfw_microfrontend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdc3ba7802bb073e1707c129d66f852a07b7d9475ad47f7248aa9ac3d16a39b9
description: Embed a deployed Multi-Framework app inside Lightning Experience pages or Experience Cloud site pages as a microfrontend. With Salesforce Microfrontend, Salesforce hosts your app in a secure, sandboxed iframe and gives it a channel to communicate with the surrounding page.
products:
  - Cross Cloud
release: "264"
---
# Embed Your Multi-Framework App as a Microfrontend

Embed a deployed Multi-Framework app inside Lightning Experience pages or Experience Cloud site pages as a microfrontend. With Salesforce Microfrontend, Salesforce hosts your app in a secure, sandboxed iframe and gives it a channel to communicate with the surrounding page.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Developer, and Partner Developer editions hosted on Hyperforce.

**When:** This change is available starting in September 2026.

**How:** You can embed internal Multi-Framework apps built with React or Angular that run on the salesforce.app domain. After you deploy the app, write a thin Lightning web component that renders the `lightning-ui-embedding` base component and points its `src` attribute at your deployed app's URL. Then add that component to a Lightning page or an Experience Cloud site page.

#### See Also

- [Salesforce Microfrontend (UI Embedding)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_ui_embedding.htm&release=264.0.0&type=5 "With Salesforce Microfrontend (UI Embedding), embed your existing web apps directly in a Salesforce page and exchange data, styling, and events over a secure channel.")