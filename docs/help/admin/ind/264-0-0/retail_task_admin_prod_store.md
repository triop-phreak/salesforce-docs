---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4eb88766e67640723ae0429484a298dd6debee086ba7f74210199ff402cd9cb8
title: Associate a Product with a Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_prod_store.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_prod_store.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48b9f84e6ae7d9b4d0a992ff2fc1cddb38846703e6dadb455853ecf18324382c
description: Associate products with stores to easily track products sold at a specific store. You can mark the top-selling products as favorites and also enter a display order for each product. Display order determines the sequence of products whose assessment indicators are to be captured when performing a task. When account hierarchy for products is enabled, the products that are assigned to a retail store parent account are automatically available to all stores in that account hierarchy. Besides retail store, you can assign products to an account, or a retail store group.
products:
  - Consumer Goods
release: "264"
---
# Associate a Product with a Store

Associate products with stores to easily track products sold at a specific store. You can mark the top-selling products as favorites and also enter a display order for each product. Display order determines the sequence of products whose assessment indicators are to be captured when performing a task. When account hierarchy for products is enabled, the products that are assigned to a retail store parent account are automatically available to all stores in that account hierarchy. Besides retail store, you can assign products to an account, or a retail store group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

When sequencing the assessment indicator of products during a task, the display order is considered only if the product isn’t associated with the retail store through account hierarchy.

1. From the App Launcher, find and open **Retail Stores**.
2. Select the store.
3. From the Store Products related list, click **Add**.
4. Select the date to apply the association.
5. Select a product.
    
    You can mark the product as Favorite and enter a default quantity.
6. Enter the display order of the product.
7. Save your changes.

#### See Also

- [_Salesforce Help_: Enable Account Hierarchy for Products](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_enable_accounthierarchy.htm&type=5&language=en_US)