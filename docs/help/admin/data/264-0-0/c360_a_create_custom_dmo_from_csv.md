---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 102032fe0f40b86dbddc85b13acea7e49781996bfae7718bd96db12836961453
title: Create a Custom Data Model Object from a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_custom_dmo_from_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_dmo_from_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85c5db0b9bd727721c7444ef6fba46dca58e49d5d6729da4b7e38798afe1893c
description: Use a custom data model object (DMO) to store information that is unique to your business. You can add a custom DMO by uploading a CSV file.
products:
  - Data 360
release: "264"
---
# Create a Custom Data Model Object from a CSV File

Use a custom data model object (DMO) to store information that is unique to your business. You can add a custom DMO by uploading a CSV file.

The CSV file must have four columns in this order. If the CSV file has a header row, the columns can have any name, but the column contents must follow the order.

- Field Label
- Field API Name
- Data Type
- Primary Key

1. On the Data Model tab, click **New**.
2. Click **From File**.
3. Click **Next**.
4. If the CSV file has a header row, select the header row option so that Data 360 ignores the top row.
5. To upload the CSV file, click **Choose File**.
6. Click **Next**.
7. Enter the object details for Object Label, Category, and Object Description. Object API Name is auto-filled.
8. Review the field attributes uploaded from the CSV file.
9. Click **Save**.

You can now use your custom DMO.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

Example File Upload    
| Field Label | Field API Name | Data Type | Primary Key |
| --- | --- | --- | --- |
| test-new-field-1 | test\_new\_field\_1 | Text | TRUE |
| test-new-field-2 | test\_new\_field\_3 | Number | FALSE |
| test-new-field-3 | test\_new\_field\_3 | Datetime | FALSE |

#### See Also

- [_Salesforce Help_: Data Lineage Fields](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lineage_fields.htm&release=264.0.0&type=5 "Data 360 adds fields to a data object to capture data source details.")