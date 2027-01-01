---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 212bc24cb67aa8b0a5f5d2412b6748df9fd7c5b20c7bc8dab22e9ec18a7b1ee2
title: Deleting Order Management Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_editable_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_editable_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73800861aac74baaff878a6d03ef04d5263f8bd9c72766ce7177f598e2eb8bd9
description: Certain situations require that you delete Order Management records. For example, some records can contain customer personal information and are subject to data protection and privacy regulations. To maintain data integrity, before you delete records consider their dependencies and access restrictions on some of their data.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Deleting Order Management Records

Certain situations require that you delete Order Management records. For example, some records can contain customer personal information and are subject to data protection and privacy regulations. To maintain data integrity, before you delete records consider their dependencies and access restrictions on some of their data.

- **[Considerations for Deleting Order Management Records](https://help.salesforce.com/s/articleView?id=commerce.om_considerations_deleting_order_management_records.htm&release=264.0.0&type=5)**  
    Data protection and privacy policies can require deletion of records used in Order Management. Because many records share complex relationships, the order in which you delete them is important. If you delete a record before deleting another record that references it, the reference can cause errors.
- **[Deleting Information from Restricted Data Fields](https://help.salesforce.com/s/articleView?id=commerce.om_deleting_information_restricted_data_fields.htm&release=264.0.0&type=5)**  
    Because some restricted fields can contain customer personal information, they’re subject to data privacy and protection policies. Compliance can require a user with appropriate permissions to mask or delete their values. Only a Salesforce admin or a user with the Edit Activated Orders permission can modify the restricted fields.