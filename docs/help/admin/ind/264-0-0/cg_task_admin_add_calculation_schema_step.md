---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ba2005e299dfe761b8be83b4a6063e3a69075aae953f03cc9978f8179944f1e
title: Add a Calculation Schema Step (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_calculation_schema_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_calculation_schema_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b658541284a96b973820ea98e3e160a5e011a408e29ca6338d369e1d14f3a98
description: Use calculation steps to determine the behavior for a calculation schema.
products:
  - Consumer Goods
release: "264"
---
# Add a Calculation Schema Step (Enhanced Model)

Use calculation steps to determine the behavior for a calculation schema.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106953e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106953e63 ">To create a pricing condition scale stage record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106953e63 ">
              <p>(CGCloud Business Admin</p>
              <p>OR</p>
              <p>CGCloud Retail Business Admin)</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Penny
                Perfect Pricing</p>
            </td>

          </tr>
        </tbody>
      </table>

You define calculation behavior in the calculation step or its linked pricing condition template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note If you edit the pricing condition template fields from the Calculation Step UI, it affects the Pricing Condition Template itself.

Add a calculation schema step.

1. From App Launcher, find and select **Calculation Schemas**.
2. Select a calculation schema, and then click **Edit**.
3. On the Calculation Schema Steps section, select the pricing condition template and click **Add Step**.
4. Provide the relevant step details and save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example We have an order with standard order items weighing 1,200 kg, return items weighing 200 kg, and Free Items weighing 100 kg.  With Item Meta Rules, you can define how to sum up these items in an order.

Here “Delivery (excl. Free Item)” is used as the item meta-rule that results in 1,200 kg (as in the order item template for returns and free items is set as Neutral and for standard order items it’s set as Add) being used as weight for the scale condition.

Here is the image showing order item meta rules for standard order.

![Item meta rules for standard order item template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_itemmetarules_standard.png)

Here is the image showing order item meta rules for return orders.

![Item meta rules for return order item template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_itemmetarules_returns.png)

Here is the image showing order item meta rules for free items order.

![Item meta rules for free items order item template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_itemmetarules_freeitems.png)