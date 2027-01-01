---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a6334ed065fa64de574f645c9694e55dbfd32c0f7979f303c9d8f24f175e3b3
title: Exchange Data Between Salesforce and an Embedded App (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lc_ui_embedding_data_exchange.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_ui_embedding_data_exchange.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2255a34deeb19c253688463499b14e932215929a432c7613cbd03fa57ffcf2b
description: Sync data and UI state in both directions between Salesforce and your embedded app over a secure, versioned channel, so the app can react to host state and send updates back.
products:
  - Cross Cloud
release: "264"
---
# Exchange Data Between Salesforce and an Embedded App (Generally Available)

Sync data and UI state in both directions between Salesforce and your embedded app over a secure, versioned channel, so the app can react to host state and send updates back.

**Where:** This change applies to Lightning Experience, Experience Cloud LWR and Aura sites, and the Salesforce mobile app in Enterprise, Performance, Unlimited, Developer, and Partner Developer editions hosted on Hyperforce where English is the default language.

**When:** This feature is available starting September 14, 2026.

**Who:** This change is for developers who build embedded apps and who can create Lightning web components.

**Why:** Keep the embedded app and Salesforce in sync without building custom integration plumbing.

**How:** The embedded app subscribes to host UI state updates and receives full state snapshots. To send data back, the app dispatches custom events that the host Lightning web component listens for. Data is copied with structured clone, so pass only cloneable values.