---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9164a06495ea66688a991b15d797cd81810ecf41c94815a172df88cf50059f6
title: Cash Float Transactions (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_cash_float_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_cash_float_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc0b2f41111b6723331cbcae861be68b39dbf341ffdc986a648ddbbcebd454f0
description: Configurations needed for the creation of cash float transactions for standard orders, van sales, or delivery documents. Cash flow transactions are tracked only for payments made in cash or check for the order or direct store, or van sales deliveries.
products:
  - Consumer Goods
release: "264"
---
# Cash Float Transactions (Enhanced Model)

Configurations needed for the creation of cash float transactions for standard orders, van sales, or delivery documents. Cash flow transactions are tracked only for payments made in cash or check for the order or direct store, or van sales deliveries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

Here’s an illustration of various templates that need to be configured for cash float creation.

![Templates to be configured for creation of cash float transactions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_cash_float.png)

Configurations needed for creating cash float transactions:

- In Order Template
    - Inventory Reference 1 as needed (for example, as Tour). You can even set the inventory reference as Vehicle or Actual User. You can use Inventory Reference 2, Inventory Reference 3, or Inventory Reference 4 fields in place of Inventory Reference 1. Depending on the reference field that is used here, the corresponding reference field on Inventory Transaction Template needs to be checked.
    - Order Template Order Payment Template record associated to Order Payment Template.
- In Order Payment Template, Order Payment Inventory Transaction with
    - Active as Yes
    - Inventory Control Template as Tour Inventory (Tour) in line with the inventory reference. If the inventory reference is Vehicle, choose the Inventory Control Template as Tour Inventory (Vehicle). For the user, choose Tour Inventory (User).
    - Payment Method as needed.
    - Inventory Transaction Template as needed.
- In Inventory, a new inventory with the Record Type as Cash Float.
- In Inventory Control Template
    - Record Type as Cash Float
    - Tour or Vehicle or User Policy as One depending on the inventory reference present in the order template. A cash float inventory and cash float inventory transaction is created if this anchor combination doesn’t exist. If the anchor combination exists for an inventory, then no new inventory is created and the inventory transactions are added to the existing inventory.
- Inventory Control Measure as Value/Domestic Currency.
- In Inventory Transaction Template
    - Transaction Control as needed
    - Transaction Type as needed
    - Inventory Reference in correlation with the Inventory Reference in the Order Template