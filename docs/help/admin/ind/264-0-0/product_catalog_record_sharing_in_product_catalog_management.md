---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa52e2d263c1250a3a3d3088d0da935c8236c34dd84d822c61747ce0cb0af3ba
title: Record Sharing in Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_record_sharing_in_product_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_record_sharing_in_product_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6eb92ab8ec2fa6cb08de8e761c60f9b87b46b34e5d2f9706ca0f7977b77df31e
description: Set up record sharing and grant all runtime users of Product Catalog Management read access to all child records and related object records for a given product.
products:
  - Revenue Cloud
release: "264"
---
# Record Sharing in Product Catalog Management

Set up record sharing and grant all runtime users of Product Catalog Management read access to all child records and related object records for a given product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Give all runtime users read access to these objects:

- Attribute Category
- Attribute Category Attribute
- Attribute Definition
- Attribute Picklist
- Attribute Picklist Excluded Value
- Catalog
- Product
- Product Attribute Definition
- Product Category Disqualification
- Product Category Qualification
- Product Classification
- Product Classification Attribute
- Product Component Group
- Product Component Group Override
- Product Disqualification
- Product Qualification
- Product Related Component Override
- Product Ramp Segment (Available only when you have Revenue Cloud and Ramp Deals enabled)
- UnitOfMeasure (Available only when you have Revenue Cloud)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If a bundle product's gear icon appears greyed out in Browse Catalogs, the user may be missing read access to the Product Component Group object. For details, see [Bundle Product Not Configurable in Browse Catalogs](https://help.salesforce.com/s/articleView?id=005316734&type=1&language=en_US).

#### See Also

- [Set Up Record Access for Your Users](https://help.salesforce.com/s/articleView?id=platform.users_manage_sharing.htm&type=5&language=en_US)
- [Create Guest User Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_guest.htm&type=5&language=en_US)