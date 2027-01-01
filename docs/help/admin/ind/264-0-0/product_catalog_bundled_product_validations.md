---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faa51e2d7ff14466862369e01502727121253d8f3afdfd4557293e2254d9c1d3
title: Manage Validations for Product Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_bundled_product_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_bundled_product_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a016f04cfbcc29cdf22082e7508a4071d0a7ed2ce6703e694d34abb589ecc52b
description: As product bundles grow over time, tracking the number of components and ensuring that every component meets the cardinality and structural requirements can become challenging. Validate Product Definition runs on-demand checks against your entire bundled product to ensure compliance. The validations also suggest corrective actions to help maintain the integrity and accuracy of your product configurations.
products:
  - Revenue Cloud
release: "264"
---
# Manage Validations for Product Bundles

As product bundles grow over time, tracking the number of components and ensuring that every component meets the cardinality and structural requirements can become challenging. Validate Product Definition runs on-demand checks against your entire bundled product to ensure compliance. The validations also suggest corrective actions to help maintain the integrity and accuracy of your product configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

## Configurable Product Validations

Here’s what’s validated for configurable parent products:

- The number of products in a group must be greater than or equal to the minimum number of components in the group.
- The number of required products in a group must be less than or equal to the maximum number of components in the group.
- The number of child groups under a parent group must be greater than or equal to the minimum number of components in the parent group.
- The number of child groups that have required product components must be less than or equal to the maximum number of components in the parent group.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Consider a parent group PG that has this cardinality:

- Minimum number of components: 2
- Maximum number of components: 4

The parent group has only one child group CG1.

The validation fails because the parent group must have a minimum of 2 child groups but only one child group exists.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Consider a parent group PG that has this cardinality:

- Minimum number of components: 1
- Maximum number of components: 1

The parent group has two child groups with these components:

- Child group CG1 has one optional product
- Child group CG2 has one optional product

The validation succeeds because both the child groups have optional products, and users can select a product from either of these groups at runtime. The number of required products is 0, which is less than the maximum number of components in the group, which is 1.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Consider a parent group PG that has this cardinality:

- Minimum number of components: 1
- Maximum number of components: 1

The parent group has two child groups with these components:

- Child group CG1 has one required product
- Child group CG2 has one required product

The validation fails because both the child groups have required products. The number of required products in a group is 2, which is greater than the maximum number of components in the group, which is 1.

## Example of a Static Product Validation

Here’s what’s validated for static parent products:

- The default number of components in a group must be greater than or equal to the minimum number of components in the group.
- The default number of components must be less than or equal to the maximum number of components in the group.
- The number of child groups under a parent group must be greater than or equal to the minimum number of components in the parent group.
- The number of child groups under a parent group must be less than or equal to the maximum number of components in the parent group.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Consider a parent group PG that has this cardinality:

- Minimum number of components: 2
- Maximum number of components: 5

The parent group has two child groups with these components:

- Child group CG1 has one required product.
- Child group CG2 has one optional product.

The validation succeeds because the number of child groups under PG is equal to the minimum number of components but less than the maximum number of components.

- **[Validate the Product Definition](https://help.salesforce.com/s/articleView?id=ind.product_catalog_validate_product_definition.htm&release=264.0.0&type=5)**  
    Use Validate Product Definition to check the integrity of your product bundles.