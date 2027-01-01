---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 530a508d19ac0a9510b6801e1cc694fea04cbedf3199a25c7c21c895aa59e393
title: Advanced Promotions Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_advanced_promotions_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_advanced_promotions_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b9188a51864b8305245ce61c3a29477db1af49a62188668c6a0d30d3d8bbc21
description: To set up and run advanced promotions, use Advanced Promotion objects.
products:
  - Consumer Goods
release: "264"
---
# Advanced Promotions Key Objects

To set up and run advanced promotions, use Advanced Promotion objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows the objects to manage advanced promotions.

![Objects under Advanced Promotions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_advancedpromotion_keyobjects.png)

  
| Object | API Name | Description |
| --- | --- | --- |
| Account | Account | Information on customers with whom you conduct your business. An account can be a retailer, distributor, wholesaler, or consumer. |
| Advanced Promotion | cgcloud\_\_Promotion\_\_c | Agreements between a manufacturer and a customer to increase revenue and market share by using temporary price reductions or in-store displays. |
| Customer Set | cgcloud\_\_Account\_Set\_\_c | Set of customers who perform similar activities such as promotion, pricing, or activities. You can manually create a customer set, integrate it through an external system, or add it via segmentation rules. |
| Product | Product2 | Product details and related information, such as product parts, product conditions, unit of measure, product managers, and warehouses. |
| Promotion Push Status | cgcloud\_\_Promotion\_Push\_Status\_\_c | Status and statistics for each push process for promotions. Applicable only for promotions that you select for the push process. |
| Promotion Template | cgcloud\_\_Promotion\_Template\_\_c | Determines the type of promotion your Key Account Manager (KAM) wants to create. Before a KAM creates a promotion, a business admin must create the promotion template. The KAM can use the template to create multiple promotions. |
| Promotion Template Hierarchy | cgcloud\_\_Promotion\_Template\_Hierarchy\_\_c | Template to create promotion hierarchies that help to extend or push promotions at different levels in customer hierarchies. |
| Promotion Template Tactic Template | cgcloud\_\_Promotion\_Template\_Tactic\_Template\_\_c | Association between Promotion Template and Tactic Template. |
| Tactic | cgcloud\_\_Tactic\_\_c | Lowest level of task—action-wise or procedural—to perform as a step in the running of a promotion. |
| Tactic Product | cgcloud\_\_Tactic\_Product\_\_c | Products of a promotion at a tactic level with details, such as quantities and hurdle classification. |
| Tactic Template | cgcloud\_\_Tactic\_Template\_\_c | Template to create a tactic. A tactic controls the behavior of a promotion. |