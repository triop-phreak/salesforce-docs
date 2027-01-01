---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4075657ea61dff4d5074e6f41c8b5f7f56479adaf700ac0ef5bb3a36d9a7d7e9
title: Extract Data from Word, PowerPoint, and Excel Files in Document AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_document_ai_office_file_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_document_ai_office_file_types.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9123be5782324d83e298bedcc4574b13744775f34f97cedc6a6983071a96162b
description: Extract structured data from Microsoft Office files with the Connect API. Pass Word (.docx), PowerPoint (.pptx), and single-sheet Excel (.xlsx) files without requiring any file conversion or rigid cell-mapping.
products:
  - Cross Cloud
release: "262"
---
# Extract Data from Word, PowerPoint, and Excel Files in Document AI

Extract structured data from Microsoft Office files with the Connect API. Pass Word (.docx), PowerPoint (.pptx), and single-sheet Excel (.xlsx) files without requiring any file conversion or rigid cell-mapping.

**Where:** This change applies to Developer, Enterprise, Performance, and Unlimited editions.

**When:** This feature is available starting July 2026.

**How:** Send Office files directly to the `/ssot/document-processing/actions/extract-data` Connect API endpoint. For Word and PowerPoint files, the endpoint extracts data from the full document. For Excel files, specify the target sheet name in the API request for Document AI to extract data from that sheet.

#### See Also

- [_Salesforce Developers_: Data 360 Connect REST API Reference](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Document-AI/paths/~1ssot~1document-processing~1actions~1extract-data/post)
- [_Salesforce Help_: Billing Considerations for Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_graphs.htm&language=en_US)
- [_Salesforce Help_: Record Caching and User Session Length in Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_record_caching_in_rt_data_graphs.htm&language=en_US)