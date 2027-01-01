---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6001d08891e95cde91577d5f242cef329d019dbbd4a441ccecf3648b9e02bbbc
title: Data Types in Field Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_type_field_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_type_field_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 300f43c5e3a08aa395bf02e5bb0815d97ec97a22bb19f9f99231b4727d813078
description: When mapping a data lake object (DLO) to a data model object (DMO), the data types of the DLO and DMO fields must be compatible.
products:
  - Data 360
release: "264"
---
# Data Types in Field Mappings

When mapping a data lake object (DLO) to a data model object (DMO), the data types of the DLO and DMO fields must be compatible.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note After a DLO or DMO is created, you can’t change the data type of any fields. For more information, see [Data Type of Data Lake Object and Data Model Object Fields Cannot be Changed](https://help.salesforce.com/s/articleView?id=001233477&type=1&language=en_US).

This compatibility matrix doesn't apply to accelerated or federated DLOs. For an external DLO, each remote field's data type must map exactly to the corresponding Data 360 data type.

 
| DLO Field Data Type | Compatible DMO Field Data Types |
| --- | --- |
| Boolean | Boolean |
| Currency | Currency |
| Date | Date |
| DateTime | DateTime |
| Email | Email, Phone, Text, URL |
| Percent | Percent, Number |
| Phone | Phone, Email, Text, URL |
| Number | Number, Text |
| Text | Text, Email, Phone, URL |
| URL | URL, Email, Phone, Text |

A system field cdp\_sys\_record\_currency\_\_c holds the currency ISO code for the currency value and it's auto-mapped. See [Data Types in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_types.htm&release=264.0.0&type=5 "Data 360 supports these data types.")