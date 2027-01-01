---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e3170485cdd5bd078a133548234e794545e730112bca9c62e08643e28a7d709
title: Prepare Salesforce for Lightning Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_google_prep_sfdc.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_google_prep_sfdc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6312f294245dbc794f7e34bbea36fe18c2f12d0b1aa14215874dab12b64c561
description: After an IT pro or Google administrator has prepared your G Suite account for Lightning Sync, complete the necessary steps to set up Salesforce, too. From Salesforce, first register the Google API site. Then, select settings to connect the applications using OAuth 2.0 for Google.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Prepare Salesforce for Lightning Sync

After an IT pro or Google administrator has prepared your G Suite account for Lightning Sync, complete the necessary steps to set up Salesforce, too. From Salesforce, first register the Google API site. Then, select settings to connect the applications using OAuth 2.0 for Google.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33782e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33782e81 ">To access and edit Lightning Sync setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33782e81 ">
              <p>Manage Users</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Lightning Sync</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

Before preparing Salesforce for Lightning Sync, make sure that you’ve taken the necessary steps to prepare your company’s G Suite account to communicate with Salesforce.

1. From Setup, [Register a new remote site](https://help.salesforce.com/apex/HTViewHelpDoc?id=configuring_remoteproxy.htm&language=en_US) for https://www.googleapis.com. Don’t disable protocol security for the site, or Salesforce can’t connect with Google.
2. From Setup, enter Sync in the Quick Find box, then select **Gmail Integration and Sync**.
3. Select **Let users sync contacts, events, or both between Google and Salesforce** to enable Lightning Sync.
4. Click **Let users sync contacts, events, or both between Google and Salesforce** to see additional setup steps.
5. Select **OAuth 2.0** as your preferred connection method.
6. Upload the private key for your Google service account. Your Google admin generated the key when setting up the service account for Lightning Sync. If you need to download your key again, your Google admin can do so from the Google API Console on the APIs & Services Dashboard.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)
    
    Important People in possession of your private JSON key have access to your company’s Google account. Therefore, only share the key with team members who need it, and share it via secure pathways. For example, emailing your private key isn’t a good idea.

When you’re finished, run the Lightning Sync connection test to make sure that you’ve set up your connection correctly.