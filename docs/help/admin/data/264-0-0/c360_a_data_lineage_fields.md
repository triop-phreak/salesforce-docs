---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d06b3f3e284725933fb5059fe35a6f2b9f8a91df49f1da42fc2c3410737c45
title: Data Lineage Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_lineage_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_lineage_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45be0df5702af2470e7790fab26f99ef3a566f9e1fda673ffb32d207a34a3c79
description: Data 360 adds fields to a data object to capture data source details.
products:
  - Data 360
release: "264"
---
# Data Lineage Fields

Data 360 adds fields to a data object to capture data source details.

- Data Source—A reference ID for the logical name referring to the source of records, also identified as the external source ID. For example, SFMC\_1487860 indicates records from Salesforce Marketing Cloud Engagement (SFMC) and the internal Org Id.
- Data Source Object—A reference ID for the logical name of the object where the record came from, such as the name of a cloud storage file or another connector’s external object. For example, SFMC\_1487860\_Campaign indicates records from Marketing Cloud Engagement, the internal Org Id, and the object Campaign.
- Internal Organization—A reference ID to the business unit or other internal organization that owns the data record. For example, data records imported from Marketing Cloud Engagement have the business unit Id of where the data record originated from. The Internal Organization ID is not mapped automatically for CRM sources.