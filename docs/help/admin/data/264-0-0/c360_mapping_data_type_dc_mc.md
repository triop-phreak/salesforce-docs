---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2257a6f5a4892afc20025667ed45fb70769074d691449d3c1755aa3d4f638a34
title: Data Type Mappings Between Data 360 and Data Extensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_mapping_data_type_dc_mc.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_mapping_data_type_dc_mc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bca838938d204d220bb4a50484d320d6a93b6762f26ef6eeb23b245b98a786a
description: Map the Data 360 data types to their corresponding data extension data types in Marketing Cloud Engagement.
products:
  - Data 360
release: "264"
---
# Data Type Mappings Between Data 360 and Data Extensions

Map the Data 360 data types to their corresponding data extension data types in Marketing Cloud Engagement.

| Data 360 BUSINESS Data Type | Data 360 Base Data Type | Data Extension Data Type |
| --- | --- | --- |
| Boolean | Boolean | Boolean |
| Currency | Currency | Text |
| Date\_Only | Date | Date |
| Date | Datetime/Timestamp | Date |
| Email | Text | Email |
| Number | Number | Decimal/Number |
| Percent | Percent | Text |
| Phone | Text | Phone |
| Text | Text/String | Text |
| URL | Text | Text |

If a field with "Text" data type in Data 360 contains an email address, it is mapped to "Email" data type in data extension.

#### See Also

- [_Salesforce Help_: Data Types in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_types.htm&type=5&language=en_US)