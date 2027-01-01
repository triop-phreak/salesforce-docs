---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c25bdea57de8a03e41754919ac52b0826676c7919b308877ab067ca79214b76
title: Delete Items Syncing with Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_delete_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_delete_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7f85e5195e69b6ddd80505262755c408f47bf401d215c2e7b2214e16f889c4d
description: Remove an item syncing with Salesforce for Outlook from both Salesforce and Outlook by deleting the item in one system only. Take care to give special treatment to recurring tasks and recently-updated items you want to delete.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Delete Items Syncing with Salesforce for Outlook (Retiring)

Remove an item syncing with Salesforce for Outlook from both Salesforce and Outlook by deleting the item in one system only. Take care to give special treatment to recurring tasks and recently-updated items you want to delete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135221e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135221e92 ">To delete items syncing between Salesforce and Outlook</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135221e92 ">Delete on all objects that users want to delete</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

First, check the sync direction for the contact, event, or task you want to delete. Next, delete the item from the system in which the item is set to flow from. If your items are set to sync in both directions, you can delete items from either system.

As a result, Salesforce for Outlook automatically removes the corresponding item in the other system.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Recurring tasks only sync from Salesforce, so there’s no need to check the sync direction before deleting those items: always delete recurring tasks in Salesforce.

1. From your personal settings, enter Salesforce for Outlook in the Quick Find box, then click **View My Configuration**.
2. Review the sync direction setting for the contact, event, or (non-recurring) task that you want to delete.
3. Delete the item in the system from which sync is flowing.
    
    For example, if you want to delete a contact, and your contacts are set to sync from Outlook to Salesforce, delete the contact in Outlook.
    
    The item you deleted is removed from both systems during the next sync cycle.

If the item was not removed from both systems, you—or another sales rep—may have updated that record within the same sync cycle and Salesforce for Outlook gave preference to the update over the delete. This behavior happens as a result of Conflict Behavior set in someone’s Salesforce for Outlook configuration, which would have let the update in one system “win” over the delete in the other. In this case, delete the record again to remove it from both systems. Or maybe check with your coworker first, who obviously cares about that item!