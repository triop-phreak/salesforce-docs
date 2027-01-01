---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6adba680c1f013fba94ae48aed4d107784fd056704795a85cdea85096a8e24f
title: Update Values in Sales Agreement Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_revisesa_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_revisesa_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12d6d4dd9b19f8877f6c4f4392b6baeb68de0bc3765e5406005ca13e5607fb3f
description: Update individual values at a time or simultaneously update multiple values of a single metric in the agreement terms table. For a draft sales agreement, you can update the agreement term values for all the schedules. For an activated or approved sales agreement, you can update the values for the current schedule, the schedule before the current schedule, and future schedules. When you make updates to an activated sales agreement, its status changes to UnderRevision. After you get the updates approved, the sales agreement is reactivated.
products:
  - Manufacturing
release: "264"
---
# Update Values in Sales Agreement Terms

Update individual values at a time or simultaneously update multiple values of a single metric in the agreement terms table. For a draft sales agreement, you can update the agreement term values for all the schedules. For an activated or approved sales agreement, you can update the values for the current schedule, the schedule before the current schedule, and future schedules. When you make updates to an activated sales agreement, its status changes to UnderRevision. After you get the updates approved, the sales agreement is reactivated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32833e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32833e72 ">To modify sales agreements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32833e72 ">Read and Edit permissions on Sales Agreement</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32833e72 ">To mass update agreement terms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32833e72 ">Mass Update for Sales Agreement System Permission</td>

          </tr>
        </tbody>
      </table>

To update the metrics of a product for a specific schedule in a sales agreement, you can also update the corresponding Sales Agreement Product Schedule record.

## Update Individual Values in Agreement Terms

Revise the individual values in the agreement terms of a draft or activated sales agreement.

1. On a sales agreement’s record page, click **Agreement Terms**.
2. Double-click on the cell that has the value that you want to edit, and edit its value.
    
    You can also click Enter (Windows/Linux) or Return (macOS) on the cell you want to edit. You can make multiple edits at a time.
3. Save your changes.
    
    The status of an activated sales agreement changes to UnderRevision. The ![Change in Value icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/change-icon.png) icon in a cell indicates that the cell has an updated value.
    
    You can view the agreement terms for all items, items with edits, and recently added items.
4. If needed, get the changes to your sales agreement approved.
    
    - If your admin set up an approval process, click **Submit for Approval**.
    - If you can self-approve the sales agreement, change the status of the sales agreement to Approved.
    
    - If the changes are approved, the status of the sales agreement changes to Activated and the values are updated in the agreement terms.
    - If the changes are rejected, the status of the sales agreement changes to Activated but the previous values are retained.

## Update Multiple Values in Agreement Terms

Simultaneously update multiple values of a draft or activated sales agreement. Concurrently update the values of all products or categories, or up to 350 products or categories for all schedules or multiple schedules.

1. On a sales agreement’s record page, on the Agreement Terms tab, click **Mass Update**.
2. Select the products or categories.
    
    You can select multiple products or categories at a time.
3. Select the necessary schedules.
    
    You can select multiple schedules at a time.
4. Select the metric that you want to change the values for.
5. Select the action.
    - Increase By
    - Decrease By
    - Replace With
6. Enter a value for the selected action.
7. To convert the value into its corresponding percentage, select **Use as percentage**.
8. Save your changes.
    
    You receive an in-app notification when the process is complete.
    
    The status of an activated sales agreement changes to UnderRevision. The ![Change in Value icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/change-icon.png) icon in a cell indicates that the cell has an updated value.
    
    You can view the agreement terms for all items, items with edits, and recently added items.
9. If needed, get the changes to your sales agreement approved.
    
    - If your admin set up an approval process, click **Submit for Approval**.
    - If you can self-approve the sales agreement, change the status of the sales agreement to Approved.
    
    - If the changes are approved, the status of the sales agreement changes to Activated and the values are updated in the agreement terms.
    - If the changes are rejected, the status of the sales agreement changes to Activated but the previous values are retained.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note When a mass update fails, users cannot view the specific failed records by default. To enable users to retain and view these error details, administrators can configure a custom component. For step-by-step instructions, see [Manage Error Records for Sales Agreement Mass Updates](https://help.salesforce.com/s/articleView?id=ind.sa_manage_error_records_for_mass_updates.htm&type=5&language=en_US)

#### See Also

- [Manage the Lifecycle of a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_lifecycle.htm&release=264.0.0&type=5 "Track the planned and actual values of agreement terms across the lifecycle of sales agreements—from inception to renewal.")
- [Manage Products and Categories in a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.sa_user_addprod_task.htm&release=264.0.0&type=5 "Key account managers can add products or categories to a sales agreement based on the product level of the agreement. After you add products or categories to a sales agreement, you must get the agreement approved. You can also update the products or categories that you add to a draft sales agreement. When a new product line or product category is introduced, or an existing line is expanded to include more products, you can add more products or categories to an activated sales agreement.")