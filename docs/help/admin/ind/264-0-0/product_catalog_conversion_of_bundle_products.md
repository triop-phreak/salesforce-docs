---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a23ff4ee2b76cbca19b7bceb844f70c8ccc8fe867c8c291ea678eca8b6841f62
title: Convert Static and Configurable Product Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_conversion_of_bundle_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_conversion_of_bundle_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab4ef23f858a1fcb5c4e800484f894421803d43183438ac7217f01a9da89624e
description: Change a static bundled product to a configurable bundled product when you want to configure the product bundle during run time. You can also change a configurable bundled product to a static bundled product when you don’t want users to configure the product bundle during run time.
products:
  - Revenue Cloud
release: "264"
---
# Convert Static and Configurable Product Bundles

Change a static bundled product to a configurable bundled product when you want to configure the product bundle during run time. You can also change a configurable bundled product to a static bundled product when you don’t want users to configure the product bundle during run time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

While you can change a static bundled product to a configurable bundled product (or vice versa), you can’t change a simple products to bundled products (or vice versa).

Also, changes to the Configure During Sale field value affects the run-time configurability behavior of the product. Ensure that you correctly configure your products.

- **[Change a Static Bundle Product To a Configurable Bundle Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_change_a_static_bundle_product_to_a_configurable_bundle_product.htm&release=264.0.0&type=5)**  
    You can change a static product bundle to a configurable product bundle when you want to configure the bundle during run time. Configurable product bundles have products under a group. Additionally, the parent product is always configurable in the run time.
- **[Change a Configurable Bundle Product to a Static Bundle Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_change_a_configurable_bundle_product_to_a_static_bundle_product.htm&release=264.0.0&type=5)**  
    You can change a configurable bundle product to a static product bundle when you don’t want to configure the bundle during run time. You can't configure products in a static product bundle during run time. Every bundle component is present in the bundle by default and can’t be removed. You can’t change the child component quantity in the run time. Every attribute of every product component has a default value.