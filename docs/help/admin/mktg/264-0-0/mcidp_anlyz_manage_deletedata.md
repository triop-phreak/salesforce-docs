---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0afbc8fd2c34dde78f3e223fa65f3be9227c487f7d31d84e1aeb896c6e83e236
title: Delete Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_anlyz_manage_deletedata.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_manage_deletedata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b1e555cc031e8c774930908f86b71494621c5268fe83c840355b8813f2ff1ab
description: When you delete data streams in your workspace within the Delete Data tab, only the measurements are deleted. The dimension values associated with the deleted data aren’t deleted. The dimension values can still appear in the platform, for example, in VLOOKUPs. Classification data, dimension-only data, CRM entities, and overarching entities are also not deleted. To delete all data from a data stream, delete the data stream from the Data Stream List.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Delete Data Streams

When you delete data streams in your workspace within the Delete Data tab, only the measurements are deleted. The dimension values associated with the deleted data aren’t deleted. The dimension values can still appear in the platform, for example, in VLOOKUPs. Classification data, dimension-only data, CRM entities, and overarching entities are also not deleted. To delete all data from a data stream, delete the data stream from the Data Stream List.

1. On the Manage tab, click **Delete Data**.
2. To delete specific data streams, click **Selected data streams** and select the data streams from the dropdown.
3. To delete all data streams, click **All data streams**.
4. Select the date range that you want to delete data from.
    
    - To delete data within specific dates, click Dates between and select the date range.
    - To delete all data up to a specific date, click Dates until and select the date.
5. Click **Delete Selected Data**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note Data is stored for 90 days from the last processing date. After 90 days, you can no longer consume, query, report, or export the data.