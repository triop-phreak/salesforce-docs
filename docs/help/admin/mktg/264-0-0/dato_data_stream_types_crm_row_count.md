---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24f45a472ae98eb55f1e41dd0832dbf74d4f11def6acb62c1217c463c2139def
title: Row Count in CRM Data Stream Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_crm_row_count.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm_row_count.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2416dccc3e45c7a79a468b2d3d7780201e0e0c89678d997085a3bfe16760cc6b
description: When a slowly changing type 2 dimension changes its value over time, each value along with its Modified Date is stored on a separate row in the database, identified by a unique Detail ID.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Row Count in CRM Data Stream Types

When a slowly changing type 2 dimension changes its value over time, each value along with its Modified Date is stored on a separate row in the database, identified by a unique Detail ID.

The same Lead Key for example, can have multiple Lead Detail ID rows. With the CRM data stream types, the row count is summed up as per the number of Detail ID rows generated in the database, regardless of the number of lead or opportunity keys themselves. So, the same Lead Key for example, with 5 different stage values on separate Lead Modified Dates, is counted as 5 rows.

**CRM Data Stream Structures**

![lead steucture](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_structure.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note The "Country" dimension is an attribute of the "Company key" dimension. If you don’t map the Company key and have different country values, only one country appears.