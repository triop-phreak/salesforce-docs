---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b8b08725250ffd8610f0ada14ad53e936ce0d245999cd17f022691b9bb86525
title: Perform a Delivery Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_user_dt_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_user_dt_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c676fa35b38e4dcfc67ab51d489876f7614f1c47f9acf55511d423eaa5da1e89
description: Capture real-time inventory level against the defined targets with minimal clicks.
products:
  - Consumer Goods
release: "264"
---
# Perform a Delivery Task

Capture real-time inventory level against the defined targets with minimal clicks.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8248e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8248e62 ">To use delivery tasks</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8248e62 ">
              <p>CGCloud Supervisor</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Supervisor User AND CGCloud Retail
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Under **Tasks**, tap the delivery task item.
2. Select the shipment to deliver.
    
    A partial list of products is shown.
    
    1. Tap **View More** to see the next set of products. Continue tapping **View More** until you see the complete list. The option to view fewer products is unavailable.
3. Update the delivery quantities for products if the delivered quantity is less than the ordered quantity.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note You can only enter a positive value. The value can't be more than the ordered quantity.
4. Tap **Delivered**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note It can take a few seconds to record your response when a product is delivered to the store for the first time.

The task is marked as complete, and the inventory levels are updated.