---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5dcafab65ac6eb87a0403251d77efce4fbf839ac8a71ae099352b3e0eb4415b
title: Controlling Search, Facet, and Display Behavior for Fields in a B2B Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_behavior_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_behavior_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a350274c7ccdb1c7627bdf4a41d68dc3a6ce5857954a220791cd406b50d2c05
description: Standard fields and custom field types have characteristics that affect whether you can control the behavior of search, facet, and display.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Controlling Search, Facet, and Display Behavior for Fields in a B2B Commerce Store

Standard fields and custom field types have characteristics that affect whether you can control the behavior of search, facet, and display.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- **[How Behaviors Are Controlled](https://help.salesforce.com/s/articleView?id=commerce.comm_search_behavior_how.htm&release=264.0.0&type=5)**  
    Each product in your B2B Commerce store is a record of the Product2 object. Use the Product2 object fields to control the behavior of sort, search, facet, and display. All Product2 standard fields are available to all products in your store. If you add custom fields to the Product2 object, those fields are also available to all store products.
- **[Controlling Standard Product Fields for Search in a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_behavior_standard.htm&release=264.0.0&type=5)**  
    Product and product category standard fields have characteristics that affect whether you can control a field’s searchable, facetable, displayable, and sortable behavior. You can use these characteristics to make it easier for customers to discover products when they search your store.
- **[Product Custom Fields in a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_behavior_custom.htm&release=264.0.0&type=5)**  
    Custom fields have characteristics that affect whether you can control the field’s searchable, facetable, displayable, and sortable behavior.
- **[Modify or Remove Searchable Custom Fields](https://help.salesforce.com/s/articleView?id=commerce.comm_search_custom_field_mod.htm&release=264.0.0&type=5)**  
    Before renaming or deleting a custom field that is configured as searchable in your B2B store, mark it as not searchable, and remove it from Results Filters, Sort Rules, and Displayable Fields.