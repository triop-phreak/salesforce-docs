---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bebf623cbb56bb720041d36b91b8b2345581df61b726a2111f2ee9653249c35
title: How Your Contacts Sync with Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sync_contacts_o.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_contacts_o.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2635e0a7ce4fa54f778fbfa721d08e2aba431e02501ebd8ca477d61ef0ed850e
description: You can keep your important Outlook and Salesforce contacts in sync using Salesforce for Outlook. When contacts initially sync, Salesforce for Outlook checks to see whether a contact with the same email address exists in both Outlook and Salesforce. If a matching email address exists, the two contacts are synced. If it doesn't exist, Salesforce for Outlook checks to see whether a contact with the same first name, last name, and company name exists. If it doesn't exist, a new contact is created and the two are synced.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Your Contacts Sync with Salesforce for Outlook (Retiring)

You can keep your important Outlook and Salesforce contacts in sync using Salesforce for Outlook. When contacts initially sync, Salesforce for Outlook checks to see whether a contact with the same email address exists in both Outlook and Salesforce. If a matching email address exists, the two contacts are synced. If it doesn't exist, Salesforce for Outlook checks to see whether a contact with the same first name, last name, and company name exists. If it doesn't exist, a new contact is created and the two are synced.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150329e91">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150329e91 ">To sync contacts from Salesforce to Outlook:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150329e91 ">
            <p>Read on contacts</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Contact sync direction set to
              <strong><kbd>Salesforce to Outlook</kbd></strong>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150329e91 ">To sync contacts both ways:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150329e91 ">
            <p>Read and Edit on contacts, and Read on accounts</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Contact sync
              direction set to <kbd>Sync both ways</kbd></p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Your Outlook configuration defines which items are set to sync, which direction the data flows between Outlook and Salesforce, and what happens when data conflicts. You can set up Salesforce for Outlook to sync in the following ways, depending on whether your administrator allows you to change sync directions.Salesforce for Outlook lets you sync up to 5,000 contacts, and isn’t case-sensitive when matching contacts.

- Salesforce to Outlook
- Sync both ways

This diagram shows how contacts sync.

![Contact sync flowchart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/outlookcrm_sync_flowchart.gif)

## Syncing Contacts from Salesforce to Outlook

 
| If | Then |
| --- | --- |
| A contact exists in Outlook | The Salesforce contact replaces the Outlook contact and the two are synced. |
| A contact doesn't yet exist in Outlook | Salesforce for Outlook syncs the Salesforce contact, which creates the contact in Outlook. |
| You delete a contact in Outlook | Salesforce for Outlook doesn't sync the Salesforce contact again. |
| Multiple matching contacts exist in Outlook | Salesforce for Outlook selects one of them and syncs it. |
| You update a contact in Salesforce | The Salesforce contact overwrites the Outlook contact. |
| You update a contact in Outlook | The updates remain in the Outlook contact, but doesn't sync to Salesforce. The next time updates are made to the Salesforce counterpart, the Salesforce counterpart overwrites the Outlook contact. |
| You delete a Salesforce contact | The Outlook counterpart is also deleted. If the Outlook contact is deleted and the Salesforce contact is updated, the contact is recreated in Outlook. |

## Syncing Contacts Both Ways Between Salesforce and Outlook

 
| If | Then |
| --- | --- |
| A contact exists on one side only | The contact is automatically created on the other side and the two are synced. |
| A matching contact exists | One contact record replaces the other one, and the records are synced. If your Outlook configuration specifies that Outlook contacts win, the Outlook version replaces the Salesforce version, and vice versa if Salesforce is set to win. Any change to either record is automatically reflected in the other. If records conflict, the conflict behavior setting determines which record wins. |
| Multiple matching Salesforce contacts exist | As long as there's only one version of the Outlook contact and that contact has an email address, we sync the Outlook contact with a Salesforce contact based on your matching preference, such as the contact that was most recently updated. |
| You update a contact | Both contacts are updated with the latest changes. If records conflict, the conflict behavior setting determines which record wins. |
| You delete a Salesforce contact and update an Outlook contact | The Outlook counterpart is deleted if Salesforce is set to win, and the contact is recreated in Salesforce if Outlook is set to win. |
| You delete an Outlook contact and update a Salesforce contact | The Salesforce counterpart is deleted if Outlook is set to win, and the contact is recreated in Outlook if Salesforce is set to win. |

## Excluding Certain Records from Syncing

If you chose the Sync All Outlook Items option for your sync method during setup, you can exclude certain items from syncing in these ways.

- You can choose to sync items you mark as Private in Microsoft® Outlook®. If you don’t want to sync private items, open Salesforce for Outlook Settings, and deselect the types of private items you don’t want to sync.
    
    If you have synced items in Outlook that you later mark as Private, those items remain in Salesforce. The corresponding Salesforce items, however, no longer receive updates if you modify the ones in Outlook.
- If you don’t want certain Outlook items to sync, regardless of whether they’re marked as Private, assign them to the category _Don’t Sync with Salesforce_ in Outlook. For details on using categories in Outlook, refer to your Outlook documentation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Contact sync doesn’t support Outlook categories, so contacts labeled with a Salesforce\_Sync category that don’t exist in a contacts subfolder of the same name don’t sync with Salesforce. To avoid this issue, disable contact categories and select the Salesforce\_Sync folder for new contacts in Outlook. See [EAC - New Contacts Created In Outlook with ‘Salesforce\_Sync’ Category Do Not Sync to Salesforce](https://issues.salesforce.com/issue/a028c00000j5kg9AAA/eac--new-contacts-created-in-outlook-with-salesforce_sync-category-do-not-sync-to-salesforce).

#### See Also

- [Syncing Between Salesforce for Outlook (Retiring) and Microsoft® Outlook®](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync.htm&release=264.0.0&type=5 "Stop duplicating your contacts, events, and tasks in Outlook and Salesforce and start syncing between the two systems with Salesforce for Outlook.")
- [Resolve Your Synced Contacts](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_unresolved_contacts.htm&release=264.0.0&type=5 "When contacts sync from your email app with Einstein Activity Capture, Lightning Sync, or Salesforce for Outlook, some contacts are automatically assigned to accounts based on their company. The rest are added to My Unresolved Items, where you can either assign contacts to Salesforce accounts or confirm that you want to leave them unassigned.")