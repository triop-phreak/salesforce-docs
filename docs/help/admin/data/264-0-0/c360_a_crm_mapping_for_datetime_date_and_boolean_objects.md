---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff811a1450cbd1bdb9ef17393691101271d61c17118663bffa5aa6a202c93565
title: Mapping for DateTime, Date, and Boolean Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crm_mapping_for_datetime_date_and_boolean_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crm_mapping_for_datetime_date_and_boolean_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be3c2387e58737e30734157219850f21ab1188efcb00c9adffd1c0f69989d1c6
description: The Salesforce CRM connector maps the objects DateTime, Date, and Boolean based on the object and field type.
products:
  - Data 360
release: "264"
---
# Mapping for DateTime, Date, and Boolean Objects

The Salesforce CRM connector maps the objects DateTime, Date, and Boolean based on the object and field type.

Mapping for the Date and DataTime objects when deploying a data stream and when creating a data stream using a starter bundle.

  
| Object | Field | Mapping |
| --- | --- | --- |
| Standard Object | Standard Date Field | DateTime |
| Standard Object | Custom Date Field | Date |
| Custom Object | Custom Date Field | Date |

Mapping for the Boolean object when deploying a data stream and when creating a data stream using a starter bundle.

  
| Object | Field | Mapping |
| --- | --- | --- |
| Standard Object | Standard Boolean Field | Text |
| Standard Object | Custom Boolean Field | Boolean |
| Custom Object | Custom Boolean Field | Boolean |

Mapping for the Currency object when deploying a data stream and when creating a data stream using a starter bundle.

  
| Object | Field | Mapping |
| --- | --- | --- |
| Standard Object | Standard Currency Field | Number |
| Standard Object | Custom Currency Field | Currency |
| Custom Object | Custom Currency Field | Currency |