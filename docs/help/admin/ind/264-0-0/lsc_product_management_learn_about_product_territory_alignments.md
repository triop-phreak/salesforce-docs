---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a010719133a49da449135fb14b303d5b97953961c1c98390529de49a364493f3
title: Product Territory Alignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_learn_about_product_territory_alignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_learn_about_product_territory_alignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebb6664b0b92b59f95ce81b86206a8ed95838bb30feafa6a65e1bec173614a38
description: Set up product-territory alignments to help users drive targeted product efforts, reduce errors, and comply with regulatory standards. These alignments control how products and product messages are assigned to territories, and make sure that the correct user has access to the correct product in the correct territory.
products:
  - Life Sciences
release: "264"
---
# Product Territory Alignments

Set up product-territory alignments to help users drive targeted product efforts, reduce errors, and comply with regulatory standards. These alignments control how products and product messages are assigned to territories, and make sure that the correct user has access to the correct product in the correct territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

By default, product-territory alignments are inherited downstream in the product hierarchy. But Life Sciences Cloud also provides the Parent Territory Product Alignment admin setting that enables product territory alignments to be extended all the way up in the hierarchy to all parent territories.

Product-territory alignment in Life Sciences Cloud is determined through explicit (direct) alignment, parent-based inheritance, and explicit exclusion.

- Explicit alignment (direct alignment): A product is explicitly aligned to a specific territory. This means that the product is directly available in that territory, regardless of other hierarchy-based rules.
- Inherited from parent (parent alignment): A product is inherited from a parent territory. This means that it was aligned to a parent territory and is automatically made available to the child territory through inheritance.
- Directly excluded (exclusion): A product is explicitly excluded from a territory. This means that the product is unavailable for a child territory even when the parent territory is aligned to the product.

The final product alignment consisting of only non-excluded products—whether explicitly aligned to the territory or inherited from a parent—is available to users in that territory.

When you align products to territories, the system automatically creates Product Territory Availability records in the Queued status. An invocable action creates Product Territory Detailed Availability records for the queued Product Territory Availability records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note As an alternative to using the Admin Console for product-territory alignment, admins can import product-territory alignment data from an external system and run the Publish Draft Product Territory Alignments batch job. To learn more, see [Create Product Territory Alignments in Bulk](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_product_territory_alignments_bulk.htm&release=264.0.0&type=5 "Import multiple product records from external systems, align them with territories, and create detailed availability records by using the Publish Draft Product Territory Alignments batch job.").

Here are the alignment types—Exclusion, Inclusion, and Territory and Subordinates Inclusion and the sharing rules.

  
| Symbol | Meaning | Product Territory Availability Alignment Type |
| --- | --- | --- |
| ![Checkbox with no selection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/product_not_aligned.png) | Indicates that a territory isn't aligned to a product. | No Product Territory Availability record created |
| ![Checkbox with a green tick mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/product_direct_inclusion.png) | Indicates that a territory is directly aligned to a product. If this territory is a child territory, it means that even if the parent territory isn't aligned to the product, the child territory still has access to it. | Inclusion |
| ![Checkbox with a red cross](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/product_exclusion.png) | Indicates that a territory is excluded from the alignment, even though its parent territory is aligned to the product. | Territory Exclusion |
| ![Checkbox with a blue tick mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/product_indirect_inclusion.png) | Indicates that a territory is included, because one of its parent territories is aligned. | Inclusion (Inherited) |
| ![Checkbox with double tick marks in blue](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/product_territory_sub_inclusion.png) | Indicates that a territory, as well as its child territories, is aligned to a product. | Territory and Subordinates Inclusion |

When you enable the Parent Territory Product Alignment admin settings, products assigned to a territory are automatically aligned with its parent territories as well, all the way up in the hierarchy. However, when you make changes to the admin setting, the new rules aren't applied retroactively to existing Product Territory Availability records.

- **[Align Products with or Exclude Products from Territories](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_align_exclude_products.htm&release=264.0.0&type=5)**  
    Configure precise and targeted product-territory alignments by using territory exclusions. When you exclude a child territory, it doesn't inherit the product alignment of its parent territory record.
- **[Create Product Territory Alignments in Bulk](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_product_territory_alignments_bulk.htm&release=264.0.0&type=5)**  
    Import multiple product records from external systems, align them with territories, and create detailed availability records by using the Publish Draft Product Territory Alignments batch job.
- **[Align Messages with or Exclude Messages from Territories](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_align_exclude_messages.htm&release=264.0.0&type=5)**  
    To help users quickly and efficiently deliver key messages to healthcare providers, assign product messages to the territories that are aligned with a product.