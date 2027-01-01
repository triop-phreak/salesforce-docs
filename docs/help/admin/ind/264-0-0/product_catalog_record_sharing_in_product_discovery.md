---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 694f7df823e023e9221ffecda9dcc0518354373aa63859d8106c2feb40cfae7d
title: Record Sharing in Product Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_record_sharing_in_product_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_record_sharing_in_product_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9c24cd603f34e6c8e0ac81e8c03381536a876fc7fe13af017aaa4ddaaa5785e
description: Set up record sharing and grant all runtime users of Product Discovery read access to all child records and related object records for a given product.
products:
  - Revenue Cloud
release: "264"
---
# Record Sharing in Product Discovery

Set up record sharing and grant all runtime users of Product Discovery read access to all child records and related object records for a given product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Give all runtime users read access to these objects:

- If necessary, Account
- Attribute Category
- Attribute Category Attribute
- Attribute Definition
- Attribute Picklist
- Attribute Picklist Excluded Value
- Catalog
- To use qualification or pricing:
    - Decision Matrix
    - Expression Set
- Product
- Product Attribute Definition
- Product Classification
- Product Classification Attribute
- Product Component Group
- Product Component Group Override
- Product Related Component Override
- To use qualification:
    - Product Disqualification
    - Product Qualification
    - Product Category Disqualification
    - Product Category Qualification
- To use ramp deals, Product Ramp Segment
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The Product Ramp Segment object is available only when you have Revenue Cloud and Ramp Deals enabled.
- To use usage-based pricing, Unit Of Measure
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The Unit of Measure object is available only when you have Revenue Cloud and Ramp Deals enabled.
- To use Guided Product Selection:
    
    - Assessment
    - Assessment Question
    - Assessment Question Response
    - Omni Process
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Guided Product Selection is available only for Salesforce Lightning Service Console users. These objects are available only when Guided Product Selection is set up.

To proceed with the rest of the Revenue Cloud setup, see [Set Up Revenue Cloud](https://help.salesforce.com/s/articleView?language=en_US&id=ind.set_up_revenue_cloud.htm).