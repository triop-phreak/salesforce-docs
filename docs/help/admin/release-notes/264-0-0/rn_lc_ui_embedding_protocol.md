---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3850a777c4312a71c9e7cdda79c45d6d6b9419b367c503eba1c7b9ddadb3720b
title: Build the Embedding Bridge Without a Salesforce Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lc_ui_embedding_protocol.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_ui_embedding_protocol.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 735473bff6a6bd9770339185ed44547eb815832a5198c30f33eee6f792a5a888
description: Communicate with the Salesforce host directly over the sf-embedding protocol in plain JavaScript, with no dependency on a Salesforce package.
products:
  - Cross Cloud
release: "264"
---
# Build the Embedding Bridge Without a Salesforce Package

Communicate with the Salesforce host directly over the sf-embedding protocol in plain JavaScript, with no dependency on a Salesforce package.

**Where:** This change applies to Lightning Experience, Experience Cloud LWR and Aura sites, and the Salesforce mobile app in Enterprise, Performance, Unlimited, Developer, and Partner Developer editions hosted on Hyperforce where English is the default language.

**When:** This feature is available starting September 14, 2026.

**Who:** This change is for developers who build embedded apps and who want full control of the communication layer.

**Why:** Talk to the Salesforce host without adding a package dependency to your app, which is useful when you want to manage the communication layer yourself.

**How:** Instead of importing a Salesforce package, implement the `sf-embedding` protocol in your app to send and receive messages with the host. You handle the embedding lifecycle, data exchange, and events directly over the protocol.