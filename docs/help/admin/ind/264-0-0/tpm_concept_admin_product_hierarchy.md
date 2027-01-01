---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0aab95339418f34325c9c94300bd3ac41772b570803aeb86e82611ecbb71fb60
title: Product Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_admin_product_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_product_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ccf10d15b98958ae39051165ad60a2944f695755b091cd6b0a325feac5b4bf8
description: TPM provides default product hierarchy levels that can be adjusted, but any changes that you make must adhere to the product constraints.
products:
  - Consumer Goods
release: "264"
---
# Product Hierarchy

TPM provides default product hierarchy levels that can be adjusted, but any changes that you make must adhere to the product constraints.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Hierarchy depth affects how Validation KPIs report Product Group 1 and Product Group 2. See [Create Validation KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_validation_kpi.htm&release=264.0.0&type=5 "Create validation rules for editable KPIs and editable calculated KPIs.").

TPM includes these default product levels from highest to lowest.

1. Category
2. Subcategory
3. Brand
4. Flavor
5. Package
6. Product

You can include intermediate levels such as sub-category, if necessary. However, keep these constraints in mind:

- A hierarchy can have up to 10 levels.
- You can add product hierarchy levels above Category, but they won't be used in Trade Promotion Management (TPM). TPM’s workflows and processes ignore those higher levels.
- If you rename a level, don’t change the level’s API name because the system uses the API level name for various functions.
- A product hierarchy must have at least two levels.
- All branches of the hierarchy must have an equal number of levels. If a category has two sub-categories and one of the sub-categories has a brand, define a brand for the other sub-category. For example, if sub-category 1 (Soft Drinks) has a brand level defined (Empower Cola), then sub-category 2 (Juices) must also have a brand level defined (Mango Splash). This ensures that both sub-categories are consistent in their hierarchical structure.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example This example shows a product hierarchy for the Snacks category, and focuses on Trail Mix products under the Happy Trails brand. The Happy Trails brand, further focuses on the Fruit & Nut variety. The package level details the packaging options available for the sub-brand, including different sizes, such as 8 ounces and 16 ounces.

- Category: Snacks
    - Sub-Category: Trail Mix
        - Brand: Happy Trails
            - Sub-Brand: Happy Trails Fruit & Nut
                - Package: 8 ounces
                    - Product: Happy Trails F&N (8 ounces)
                - Package: 16 ounces
                    - Product: Happy Trails F&N (16 ounces)

- **[Considerations for Product Hierarchy](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_product_hierarchy_planning.htm&release=264.0.0&type=5)**  
    Before you make changes to the product hierarchy, consider the associated business processes for each hierarchy level.
- **[Create a Product Hierarchy](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_product_hierachy_define_attributes.htm&release=264.0.0&type=5)**  
    Create a hierarchy to organize your product offerings.