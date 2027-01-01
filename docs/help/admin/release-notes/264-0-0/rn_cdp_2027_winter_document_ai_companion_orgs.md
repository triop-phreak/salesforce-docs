---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b1419b21b2ae94ac89ca8e81ffa51ad886882b4e09832dc3849ed4db6551f0f
title: Access Document AI Configurations and Run Extraction in Companion Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_document_ai_companion_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_document_ai_companion_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebe5691aa01d940ff60c51e5f776f263f7d1d799c93b451eabe63da332c8bc0b
description: View and export Document AI configurations created in your home org directly from Data Cloud One companion orgs. Configurations updated in the home org sync automatically to companion orgs in read-only mode.
products:
  - Cross Cloud
release: "264"
---
# Access Document AI Configurations and Run Extraction in Companion Orgs

View and export Document AI configurations created in your home org directly from Data Cloud One companion orgs. Configurations updated in the home org sync automatically to companion orgs in read-only mode.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This functionality is available starting October 2026.

**How:** In the companion org, go to Data 360 **Process Content** and select **Document AI** to view or export schemas synced from the home org. The companion org shows all configurations in the shared data space in read-only mode.

You can call Document AI Connect APIs (generate schema, extract data, get configuration, and detect schema) directly from companion orgs.