---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 235e5d1cf432c4f49199faa50fbf768c3e313711b4f85da697b9cd6e5009166e
title: Composite Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_composite_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_composite_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d965b1039fcd8695683b2a6453262f52e0370165283eb6dcb95f4ed1d1af8113
description: Use a composite key to uniquely identify a record.
products:
  - Data 360
release: "264"
---
# Composite Key

Use a composite key to uniquely identify a record.

In Data Cloud, you can assign composite keys only for Bring Your Own Lake (BYOL) data shares. To assign a composite key, use one of these options.

- Search for and select the appropriate fields in the data source table to designate as a composite key.
    
    ![Composite key using clicks to select multiple fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Composite_Key_Multiple_Fields.png)
- In cases where the data source table has an existing primary key or not all rows have unique values, use the [formula field](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_expression_library.htm&type=5&language=en_US) to define a formula that can combine two or more source fields to generate a composite key.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note A formula is ideal for file-based data sources such as Amazon S3, Google Cloud Storage, Microsoft Azure, and Secure File Transfer (STFP).
    
    For example, in this Sales Order Detail database, not all rows have unique values. By combining the Order ID and SKU fields, you can use a formula to generate a composite key and configure it as the primary key for your data source.
    
    ![Composite key example data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/CompositeKey1.png)
    
    Use the formula field functionality to define a formula that can transform your fields to provide a composite key.
    
    ![Composite key example formula.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Formula_Field.png)
    
    After you create the formula field “OrderID\_SKU\_Composite”, it can be configured as the primary key for your data source.
    
    ![Composite key selection using a primary key.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/CompositeKey3.png)