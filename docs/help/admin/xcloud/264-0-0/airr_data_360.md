---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79eb26d881bc094ca444371591f3f1271e2fac5e1ce3a94ea6f45ca9d07b5593
title: Data 360 Objects and Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/airr_data_360.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.airr_data_360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71b9d977e1d887d3fd8947f6ba462c801e49177936b3e8c8a94a6697193f1e88
description: For orgs with Data 360, AI Relationship Research can search data model objects (DMOs).
products:
  - Cross Cloud
release: "264"
---
# Data 360 Objects and Documents

For orgs with Data 360, AI Relationship Research can search data model objects (DMOs).

Data 360 search provides:

- Relationship evidence from email and call history stored in Data 360.
- Insights from internal documents ingested into Data 360 DMOs.
- Data from connected external systems ingested into Data 360 DMOs.

Data 360 integration is optional and requires a separate Data 360 license. Queries against Data 360 consume Data 360 credits. For information on credit consumption, contact your Salesforce account executive.

Requires: Search retrievers configured in AI Models (formerly Einstein Studio) in Data 360 pointing to relevant DMOs and search indexes. For more information, see [Retrieve Data](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&type=5&language=en_US) and [Manage Retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version.htm&type=5&language=en_US).