---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ca7e478a3724226ea1477f96be31e9b1dc217d0e5caf7f5a1801caa132b29dd
title: Make Embedded Regions Accessible to Screen Reader Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lc_ui_embedding_accessibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_ui_embedding_accessibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7550aa972581764cfa179eeed63ac2d8c88c39850ad01b5b6335d0c9f64fc653
description: The embedding frame exposes an accessible name, so screen reader users understand what the embedded region contains.
products:
  - Cross Cloud
release: "264"
---
# Make Embedded Regions Accessible to Screen Reader Users

The embedding frame exposes an accessible name, so screen reader users understand what the embedded region contains.

**Where:** This change applies to Lightning Experience, Experience Cloud LWR and Aura sites, and the Salesforce mobile app in Enterprise, Performance, Unlimited, Developer, and Partner Developer editions hosted on Hyperforce where English is the default language.

**When:** This feature is available starting September 14, 2026.

**Who:** This change is for developers who build embedded apps and who can create Lightning web components.

**Why:** Help users of assistive technologies understand and navigate to the embedded region on the page.

**How:** Set the `title` attribute on the embedding component to a short, descriptive name. Salesforce applies that name to the embedded region so that assistive technologies can announce it.