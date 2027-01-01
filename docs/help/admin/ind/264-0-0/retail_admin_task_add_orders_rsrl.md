---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fafb18d0092bc3ddf14066fef5ef690985f06147078fb821ccb496d1e0c345f3
title: Add Orders to the Retail Store Related List (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_task_add_orders_rsrl.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_task_add_orders_rsrl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5dc32a807da1da74f582fc0553e28a2a0d2dbb4d6e04cfa1efd8a98f8b20853
description: Add Orders to the Retail Store related list so you can see all the orders that are placed for a store. You can also create orders from the related list. The default fields for the related list are Order ID, Order Amount, and Order Date. You can change the field names to your business requirements.
products:
  - Consumer Goods
release: "264"
---
# Add Orders to the Retail Store Related List (Base Model)

Add Orders to the Retail Store related list so you can see all the orders that are placed for a store. You can also create orders from the related list. The default fields for the related list are Order ID, Order Amount, and Order Date. You can change the field names to your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Complete these steps before adding orders to the retail store related list.

- Select **Enable Orders** and **Enable Enhanced Commerce Orders** while enabling Order from Setup.
- Set field level security for the SalesStore field of Order.

1. From Setup, go to Object Manager and in the Quick Find box, enter Retail Storeand select a **Retail Store**.
2. Click **Page Layouts** and then click **Retail Store Layout**..
3. Click **Related Lists**.
4. Drag **Orders** from the top section to the **Related List** section.
5. Save your changes.