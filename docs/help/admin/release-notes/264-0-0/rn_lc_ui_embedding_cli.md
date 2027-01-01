---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18854798b85ce7596a1fa532bc2ef41c99213c39368252da706cd9bf4b3a2a27
title: Start UI Embedding Projects Faster with a CLI Template (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lc_ui_embedding_cli.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_ui_embedding_cli.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa6426386e83fa835b52420bdc686190f851ff34b67d501ecf61f01dc6eb89a6
description: Scaffold a ready-to-edit Lightning web component that's preconfigured for Salesforce Microfrontend (UI Embedding) with a Salesforce CLI template command.
products:
  - Cross Cloud
release: "264"
---
# Start UI Embedding Projects Faster with a CLI Template (Beta)

Scaffold a ready-to-edit Lightning web component that's preconfigured for Salesforce Microfrontend (UI Embedding) with a Salesforce CLI template command.

**Where:** This change applies to Salesforce CLI.

**Who:** This change is for developers who use the Salesforce CLI to build embedded apps.

**Why:** Skip the setup boilerplate and start from a working embedding component.

**How:** Run the `sf template generate ui-embedding` command to generate a Lightning web component that's preconfigured to embed an external app. Then set the component's `title` attribute and your app's URL.