---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b77ed083015baa08993f6720efb3c1ae62ce15dc80c4f968832aabd778a199e7
title: Product Hierarchy in Retail Execution (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_product_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_product_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67046e002001c7ce3d4c5c7fb50693000b94bde7d188d8367b129a86cc294942
description: Use the product hierarchy to organize your product offerings in retail execution processes such as orders, promotions, or inventory. When you create a product, its product level determines its position in the product hierarchy. The product is added to the hierarchy when you assign a parent to the product.
products:
  - Consumer Goods
release: "264"
---
# Product Hierarchy in Retail Execution (Enhanced Model)

Use the product hierarchy to organize your product offerings in retail execution processes such as orders, promotions, or inventory. When you create a product, its product level determines its position in the product hierarchy. The product is added to the hierarchy when you assign a parent to the product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Generally, product hierarchy information is fetched from the ERP systems via integration. A product has a dynamic (via parent relations) and a static (or “flattened”) product hierarchy for optimized access in certain scenarios such as Condition Search in Penny Perfect Pricing. In the Enhanced model, both dynamic and static product hierarchies are required for Consumer Goods Cloud processes.

For example, Dash Cranberry is mapped to its parent Upper Springs Sparkling Flavored PET via parent product, but it also contains a direct link to the parent product using Criterion 5, Package. The parent Upper Springs Sparkling Flavored PET is in turn related to its parent product, Upper Springs Sparkling, and can be directly found in Dash Cranberry as Criterion 4, Flavor.

![Product hierarchy level - flavor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_product_hierarchy_parent.png) ![Product hierarchy child product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_product_hierarchy_childproduct.png) ![product hierarchy level - package](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_product_hierarchy_parent_details.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note We support only 5 parent levels in the static (or “flattened”) hierarchy and only 6 levels in the dynamic hierarchy.

- **[Product Dynamic Hierarchy (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_product_dynamic_hierarchy.htm&release=264.0.0&type=5)**  
    Use a product dynamic hierarchy to identify, group, and search for products. Use the higher levels in the product hierarchy as filter criteria to search for products, to group product lists, or to assign pricing conditions.
- **[Parent Product (Product Group) - (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_parent_product.htm&release=264.0.0&type=5)**  
    Product group refers to a parent of the product or a product group. For a parent product, always use product Template with the type as product group.
- **[Add a Product Level to a Product Hierarchy (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_product_level.htm&release=264.0.0&type=5)**  
    You can have up to 6 levels in a product hierarchy. When you add a level, it’s added to the Product Level picklist.
- **[Translate Product Level Picklist Labels (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_translate_picklist_labels.htm&release=264.0.0&type=5)**  
    You can translate the product picklist labels to a desired language.