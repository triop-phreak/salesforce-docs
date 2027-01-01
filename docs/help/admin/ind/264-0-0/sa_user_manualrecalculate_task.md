---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96ef1012fbd3467b18469d7a70044631995fbf5e94d7890bc811b46df780a332
title: Recalculate Actuals for Sales Agreement Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_manualrecalculate_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_manualrecalculate_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a63051145d508c4e5ee3472fbb71b145d651e5a3ecbeee266a8b97d456c4c6ec
description: Recalculate actuals on the Agreement Terms tab of an active sales agreement with a single click. The recalculation process derives product quantities from all associated orders that are fulfilled from the last recalculation date, and updates the sales agreement.
products:
  - Manufacturing
release: "264"
---
# Recalculate Actuals for Sales Agreement Terms

Recalculate actuals on the Agreement Terms tab of an active sales agreement with a single click. The recalculation process derives product quantities from all associated orders that are fulfilled from the last recalculation date, and updates the sales agreement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67494e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67494e72 ">To modify sales agreements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67494e72 ">Read and Edit permissions on Sales Agreement</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67494e72 ">To update actual quantities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67494e72 ">Edit Actual Quantity of Sales Agreements Products permission</td>

          </tr>
        </tbody>
      </table>

Actuals are calculated and updated for sales agreements through the daily run automated process. Recalculate actuals after you create orders, after you import orders data, or if you notice some orders aren’t considered in sales agreement actuals. You can also recalculate actuals for future schedules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note If you manually recalculate actuals for a sales agreement on a certain day, the sales agreement isn’t considered in the daily run automated process for that day.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_tip.png)

Tip For a category-based sales agreement, if you want orders for a product in a category to be considered for actuals calculation, you must select that category as the primary category for the product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note The Recalculate Actuals button is available only when Actuals Calculation Mode is set to Orders. It isn’t shown for Manual or Data Processing Engine modes, because those modes don’t calculate actuals from orders.

1. Open a sales agreement record.
2. On the Agreement Terms tab, click **Recalculate Actuals**.
3. Select the schedules that you want to recalculate the actuals for.
    - Current schedule
    - Past and current schedules
    - Current and future schedules
4. Click **Recalculate**.
    
    You receive an in-app notification when the process is complete.

To view the latest values, refresh the agreement terms.

#### See Also

- [Recalculate Actuals for Sales Agreement Terms](https://help.salesforce.com/s/articleView?id=ind.sa_user_manualrecalculate_task.htm&release=264.0.0&type=5 "Recalculate actuals on the Agreement Terms tab of an active sales agreement with a single click. The recalculation process derives product quantities from all associated orders that are fulfilled from the last recalculation date, and updates the sales agreement.")
- [How Are Sales Agreement Actuals Calculated?](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_reference.htm&release=264.0.0&type=5 "A daily automated process derives and calculates sales agreement actuals from orders, from orders associated with contracts, or from quantities imported from external systems. Users can also manually recalculate the actuals of an activated sales agreement.")
- [Choose How Sales Agreement Actuals Are Calculated By Default](https://help.salesforce.com/s/articleView?id=ind.sa_admin_actualscalc_task.htm&release=264.0.0&type=5 "Define how actuals are calculated and updated by default in all sales agreements in your Salesforce org. Sales agreements actuals can be derived from orders, from orders associated with contracts, or from data imported from external systems. You can also give users the permission to change how the actuals of specific sales agreements are calculated. Users can also manually update the actual quantities of products for every schedule when a sales agreement is active.")