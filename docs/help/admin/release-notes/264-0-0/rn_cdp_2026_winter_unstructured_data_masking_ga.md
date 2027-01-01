---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43dc30e8134a73e4e8b4d7dbc8502b14a925e771de7e61936f4e73355a8ea48a
title: Mask Sensitive Data in Unstructured Files (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_unstructured_data_masking_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_unstructured_data_masking_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 440decc3e31bec9a5a2f34c3c82a9a4e59f72a2831be7f9721434432deea6465
description: Tag sensitive information in unstructured files, such as PDFs, text documents, and HTML files, and build dynamic data masking policies that redact or nullify the tagged values. Data 360 now uses large language models (LLMs) instead of traditional personally identifiable information (PII) detection models to detect and hide sensitive content, such as financial, personal, or health values, from unauthorized users. It also supports custom tags, taxonomies, and additional languages, and shows tagging statistics in Tag Manager.
products:
  - Cross Cloud
release: "264"
---
# Mask Sensitive Data in Unstructured Files (Generally Available)

Tag sensitive information in unstructured files, such as PDFs, text documents, and HTML files, and build dynamic data masking policies that redact or nullify the tagged values. Data 360 now uses large language models (LLMs) instead of traditional personally identifiable information (PII) detection models to detect and hide sensitive content, such as financial, personal, or health values, from unauthorized users. It also supports custom tags, taxonomies, and additional languages, and shows tagging statistics in Tag Manager.

**Where:** This change applies to Lightning Experience in Data 360 Developer, Enterprise, Performance, and Unlimited editions.

**When:** This change is available starting in late October 2026.

**How:** In Data Governance, go to Content Tagging and select a confidence threshold to control which tags Data 360 applies. Add custom tagging rules in Taxonomy Builder to fine-tune detection. Then build or rebuild a search index to start tagging. Your org needs the Dynamic Data Masking license and Einstein turned on in Setup.