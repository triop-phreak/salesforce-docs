---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9f734df7b16052b6459a027a8a471697f8a2efdf4009e0f0d5c7f1f02f767e0
title: Manage Attribute Picklists in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e08f35daaf0d5b9cb686a30c6a84b608886e1b6c5b68f4a26110e8629ff1def5
description: Picklists allow you to define multiple values for a given attribute. For example, colors for t-shirts or sizes of pants. To use picklists with your attributes, you must define your picklists first before creating the attributes.
products:
  - Revenue Cloud
release: "264"
---
# Manage Attribute Picklists in Revenue Cloud

Picklists allow you to define multiple values for a given attribute. For example, colors for t-shirts or sizes of pants. To use picklists with your attributes, you must define your picklists first before creating the attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

You can reuse picklists by associating them with more than one attribute. For example, you can create a picklist Color with values such as Blue, Red, Silver, and White, and then use that picklists for all attributes that share those colors.

When creating picklists, you can choose one of these data types to define your picklist values:

- Boolean
- Date
- Datetime
- Number
- Text
- Currency
- Percent

- **[Create Attribute Picklists](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_picklists.htm&release=264.0.0&type=5)**  
    Follow these instructions to create an attribute picklist. You must create your picklists first before you create attributes of type picklist.