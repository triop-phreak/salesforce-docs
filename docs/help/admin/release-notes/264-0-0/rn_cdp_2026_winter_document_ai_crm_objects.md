---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0ee3c4dba2d95ade5f4f00e9036db4378b6ca50bab05d684c26c1e3643b49a7
title: Select Specific Salesforce Objects to Refine Document Processing in Document AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_document_ai_crm_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_document_ai_crm_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c864df440a56f299d9da750e1430aa1328fe3b79b71fe8f7197ac58e9edb0a1
description: Get precise, targeted document processing that pulls data only from the files you care about. Select only the Salesforce objects whose attachments you want Document AI to process, such as accounts or contacts. As you add or remove attachments, Document AI keeps the extracted data up to date so your document schemas stay focused on the records that matter.
products:
  - Cross Cloud
release: "264"
---
# Select Specific Salesforce Objects to Refine Document Processing in Document AI

Get precise, targeted document processing that pulls data only from the files you care about. Select only the Salesforce objects whose attachments you want Document AI to process, such as accounts or contacts. As you add or remove attachments, Document AI keeps the extracted data up to date so your document schemas stay focused on the records that matter.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**When:** This update rolled out in May 2026.

**How:** After establishing your Salesforce CRM connector, find the Content Document Version UDMO in Data 360. In Document AI, generate a schema configuration starting from a source object, and designate **Content Document Version**. Next, before you activate your schema, select the specific Salesforce object containing the files you want to evaluate.

#### See Also

- [_Salesforce Help_: Set Up a CRM Salesforce Org Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&language=en_US)
- [_Salesforce Help_: Create a Document Schema Configuration Manually](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_new_config_manual.htm&language=en_US)
- [_Salesforce Help_: Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&language=en_US)