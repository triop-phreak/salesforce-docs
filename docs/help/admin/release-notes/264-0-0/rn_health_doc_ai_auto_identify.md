---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d3e024a17c589e906e7b4396856b593795fe275dff2ee01580486034864a9bc
title: Identify the Correct Template for Document Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_doc_ai_auto_identify.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_doc_ai_auto_identify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 985c61efc70879a40ac893f8960d5dbb8db1b4dda5836d9d59e1aecca62db3f0
description: Reduce processing overhead and simplify document extraction with template auto-identification. Save time and improve template selection accuracy as the system selects the best match from multiple similar templates. For batch files, the system uses folder timestamps to associate each file with the correct template when multiple active templates share a source folder. It processes each file only once and creates a single Document Extraction Record (DER), which prevents duplicate requests and reduces extraction costs. If no template matches, the system creates a DER in an unidentified state so users can review the document, assign the correct template, and retry extraction without losing track of the file.
products:
  - Cross Cloud
release: "264"
---
# Identify the Correct Template for Document Extraction

Reduce processing overhead and simplify document extraction with template auto-identification. Save time and improve template selection accuracy as the system selects the best match from multiple similar templates. For batch files, the system uses folder timestamps to associate each file with the correct template when multiple active templates share a source folder. It processes each file only once and creates a single Document Extraction Record (DER), which prevents duplicate requests and reduces extraction costs. If no template matches, the system creates a DER in an unidentified state so users can review the document, assign the correct template, and retry extraction without losing track of the file.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Health Cloud and Agentforce for Health Cloud add-on licenses.

**Who:** This feature is available to users with the Data Cloud User, Document AI, Prompt Template User, Context Service Runtime, and Health Cloud Foundation permission sets.

**How:** From Setup, go to Document AI for Health, and turn on Auto-Identify.

#### See Also

- [_Salesforce Help:_ Document AI for Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_pdf_ingestion_idp.htm&language=en_US)