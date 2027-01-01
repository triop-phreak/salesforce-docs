---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17c09a1d87871684a71c4fb722765f0729363263b54c8d06798e1db503163fd0
title: Ingest Historical File Attachments to Enhance Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_ingest_historical_file_attachments_to_enhance_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ingest_historical_file_attachments_to_enhance_search.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed13343d4e9e5a9e0715741c0140c8051be260a6b7c3e01fd9b8e342d1e13072
description: Use the Salesforce CRM connector to ingest historical file attachments into Data 360 automatically. Historical file attachments include content files, such as documentation or customer support files, that were attached to Salesforce objects before you created the Salesforce CRM connection or content data streams. Data 360 converts the historical content into searchable vectors and improves the efficiency of generative AI, analytics, and automation while preserving search context.
products:
  - Cross Cloud
release: "262"
---
# Ingest Historical File Attachments to Enhance Search

Use the Salesforce CRM connector to ingest historical file attachments into Data 360 automatically. Historical file attachments include content files, such as documentation or customer support files, that were attached to Salesforce objects before you created the Salesforce CRM connection or content data streams. Data 360 converts the historical content into searchable vectors and improves the efficiency of generative AI, analytics, and automation while preserving search context.

**Where:** This change applies to All Editions supported by Data 360.

**When:** This change is available starting in July 2026.

**How:** In Data 360 Setup, create or deploy a data stream for the Salesforce object whose attachments you want to ingest. Then deploy a Standard Content Data Bundle and an advanced search index.

#### See Also

- [_Salesforce Help_: Ingest File Attachments from Salesforce Objects to Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_document.htm&language=en_US)