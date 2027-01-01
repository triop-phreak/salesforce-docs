---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6375596ccc6bfd06cfc338eef5645b871a2bdeed537668cd02ea774886221365
title: Group Cardinality Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_cardinality_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_cardinality_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e07f4ef98b7abd7f73a884f6336f48dd44a9572a6329b3f79c7a472d4cfdc2e
description: To better understand how group cardinality works in Product Catalog Management, refer to these examples.
products:
  - Revenue Cloud
release: "264"
---
# Group Cardinality Examples

To better understand how group cardinality works in Product Catalog Management, refer to these examples.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

These examples demonstrate how the group cardinality and the product component relationship settings dictate how many products you can add to the run-time cart.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Example 1

Group

- Min Number of Components: 3
- Max Number of Components: 5

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Min Quantity</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Max Quantity</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Default Quantity</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Is Component Required</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Is Default Component</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 1</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

This is an invalid configuration because the group requires at least three distinct components and the user can add only one distinct component in the run time.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Example 2

Group

- Min Number of Components: 3
- Max Number of Components: 5

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Min Quantity</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Max Quantity</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Default Quantity</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Is Component Required</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Is Default Component</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 1</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 2</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 3</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 4</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 5</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 6</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

All the child components here are distinct. This is a valid configuration if a minimum of three and a maximum of five child components are added to the cart during run time.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Example 3

This example explains the scenario when the Minimum Number of Components and Maximum Number of Components fields are left blank.

Group

- Min Number of Components: Null
- Max Number of Components: Null

This is a valid configuration and users can add a child component to this group. When the Min Components field is left blank it implies that the minimum number of distinct components in the group can be zero. When the Max Components field is left blank it implies that the maximum number of distinct components in the group can be infinite.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Example 4

Group

- Min Number of Components: 3
- Max Number of Components: 5

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Min Quantity</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Max Quantity</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Default Quantity</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Is Component Required</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Is Default Component</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 1</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 2</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 2</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 3</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 3</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Child 4</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>

This configuration violates the group cardinality because a user can only add a maximum of five distinct and required child components to the bundle.

## Group Cardinality and Product Classification Component Cardinality

Here are a few examples that demonstrate how the group and product classification cardinalities determine how many products you can add in your cart at run time.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Example 1

Group A cardinality:

- Min Number of Components: 2
- Max Number of Components: 2

Product Classification B cardinality:

- Min Quantity: 1
- Max Quantity: 5
- Quantity: 2

Products based on Product Classification B:

- Product 1
- Product 2
- Product 3
- Product 4
- Product 5

At run time, the user can select exactly two products out of the five, because the group cardinality allows a minimum and maximum of two product components. Let’s suppose the user selects Product 3 and Product 5 in the runtime.

The default quantity for Product 3 is two. However, the user can change the quantity of Product 3 to a minimum of one and a maximum of five. The user must select between one and five numbers of Product 3 products because the product classification cardinality allows a minimum of one and a maximum of five products.

The default quantity for Product 5 is two. However, the user can change the quantity of Product 5 to a minimum of one and a maximum of five. The user must select between one and five numbers of Product 5 products because the product classification cardinality allows a minimum of one and a maximum of five products.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Example 2

Group X cardinality:

- Min Number of Components: 2
- Max Number of Components: 5

Product Classification YY cardinality:

- Min Quantity: 2
- Max Quantity: 4
- Quantity: 3

Products based on Product Classification YY

- ProductYY 1
- ProductYY 2
- ProductYY 3
- ProductYY 4
- ProductYY 5
- ProductYY 6

At run time, the user can select between two and five products because the group cardinality allows a minimum of two and a maximum of five product components. Let’s suppose the user selects Product YY1 and Product YY4 in the runtime.

The default quantity for Product YY1 is three. However, the user can change the quantity of Product YY1 to a minimum of two and a maximum of four. The user must select between two and four numbers of Product YY1 products because the product classification cardinality allows a minimum of two and a maximum of four products.

The default quantity for Product YY4 is three. However, the user can change the quantity of Product YY4 to a minimum of two and a maximum of four. The user must select between two and four numbers of Product YY4 products because the product classification cardinality allows a minimum of two and a maximum of four products.