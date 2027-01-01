---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31eab196f498d5ee3374d8c6cff49699ed2bd00e90d11503f74948e8cd5dba47
title: Reset Sync for Lightning Sync Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/exchange_sync_admin_reset.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_reset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed9e9e5345a625fffe33eacf978bfcf3ce699c407cbd5cf64de704549f49f9ea
description: If a rep has trouble syncing between your email server and Salesforce, Salesforce admins can reset that rep’s sync process. Resetting sync clears out and then restores the connections between a rep’s email and calendar applications and Salesforce records. Resetting the sync process doesn’t affect information stored in those records.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Reset Sync for Lightning Sync Users

If a rep has trouble syncing between your email server and Salesforce, Salesforce admins can reset that rep’s sync process. Resetting sync clears out and then restores the connections between a rep’s email and calendar applications and Salesforce records. Resetting the sync process doesn’t affect information stored in those records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167847e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167847e81 ">To access rest sync:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167847e81 ">
              <p>Manage Users</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Lightning Sync</p>
            </td>

          </tr>
        </tbody>
      </table>

1. If set up to sync contacts using Lightning Sync for Microsoft Exchange, make sure that the reps’ Salesforce\_Sync folder contains only contacts the rep wants to sync with Salesforce. Lightning Sync for Google users can ignore this step.
2. If set up to sync events, make sure that events that the rep doesn’t want to sync are managed from the rep’s calendar application.
3. From Salesforce Setup, enter Lightning Sync Status in the Quick Find box, then select **Lightning Sync Status**.
4. Type a rep’s name, and click **Reset Sync**.
    
    During the next sync cycle, Lightning Sync:
    
    - Syncs all contacts between the rep’s Salesforce\_Sync folder (Microsoft Exchange) or Salesforce Sync group (Google Contacts) and Salesforce. Lightning Sync excludes contacts that fall outside of the filters you set in the rep’s sync configuration.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
        
        Note Contact sync doesn’t support Outlook categories, so contacts labeled with a Salesforce\_Sync category that don’t exist in a contacts subfolder of the same name don’t sync with Salesforce. To avoid this issue, disable contact categories and select the Salesforce\_Sync folder for new contacts in Outlook. See [EAC - New Contacts Created In Outlook with ‘Salesforce\_Sync’ Category Do Not Sync to Salesforce](https://issues.salesforce.com/issue/a028c00000j5kg9AAA/eac--new-contacts-created-in-outlook-with-salesforce_sync-category-do-not-sync-to-salesforce).
    - Syncs all events from the rep’s calendar application to Salesforce. Lightning Sync excludes events that fall outside of the filters you set in the rep’s sync configuration, or events that the rep prevented from syncing.
    
    If you reset a user, recreate the data source to ensure they can reconnect to the external account. If you reset a user in a configuration with a user-managed account connection, the user must reconnect from their personal settings to sync events again. In any case, if the subject, start time, or duration of an event is edited after the reset and before a reconnection, the events don’t sync.