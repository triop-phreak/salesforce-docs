---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0f762adc4e80aac427ea82b3ab1286395251c31b1b39c8bc3d847eada18394a
title: Sales Organization Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_sales_org_unit_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_sales_org_unit_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 854433f1f528fb9eaa604ee780db5e73df0f4c59e60bdde4a571b3c01a0b3f6c
description: Create business segments within the Consumer Goods Cloud to structure your data and business processes by your organizational unit by using Sales Organization objects.
products:
  - Consumer Goods
release: "264"
---
# Sales Organization Key Objects

Create business segments within the Consumer Goods Cloud to structure your data and business processes by your organizational unit by using Sales Organization objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows the objects that manage sales orgs.

![Objects under Sales Organization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_salesorgunit_keyobjects.png)

  
| Object | API Name | Description |
| --- | --- | --- |
| Sales Organization | cgcloud\_\_Sales\_Organization\_\_c | Business segments that you use to structure your data and business processes by your organizational unit. You can base business segmentation on geographical territories, product division, or account team. |
| Sales Organization User | cgcloud\_\_Sales\_Organization\_User\_\_c | Association between the Sales Org and User objects, which holds the details of a user mapped to a sales org. A user mapped to a sales org can access data in that sales org and can work on various business processes such as activities, visits, or orders for that sales org in the Consumer Goods Offline mobile app. |
| User | User | Specific business roles for a sales org. Users conduct retail activities based on the defined role (for example: sales rep or supervisor). |