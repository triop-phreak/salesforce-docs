---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: addefc2ef6ccc6a0d8fc3f92f12002e0117e3f0649f3dff177f75fac98a40a45
title: Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_upgrade_product_catalog_management_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_upgrade_product_catalog_management_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60973cc20752b16b06c8d7f91fbcdf7048a7a70951ef600c0b27b7b3717758db
description: If you've enabled Product Catalog Management before Winter ’27, understand these limitations to maintain business continuity.
products:
  - Revenue Cloud
release: "264"
---
# Product Catalog Management

If you've enabled Product Catalog Management before Winter ’27, understand these limitations to maintain business continuity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Discover Products Flow Updates](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_discover_products_flow_updates.htm&release=264.0.0&type=5)**  
    If your org uses a custom Discover Products flow created before Winter ’27, then update the flow to use the upgraded group ramps to ensure business continuity when using Groups in quotes and orders.
- **[Custom Permission Set Groups Update](https://help.salesforce.com/s/articleView?id=ind.rev_upgrade_custom_permission_set_groups_update.htm&release=264.0.0&type=5)**  
    Starting Winter ’27 release, if you have created a custom permission set group, then a known issue prevents the correct calculation of net aggregate Field-Level Security (FLS) permissions. This problem is related to the CategorySequence field on the ProductClassificationAttr and ProductAttributeDefinition objects.