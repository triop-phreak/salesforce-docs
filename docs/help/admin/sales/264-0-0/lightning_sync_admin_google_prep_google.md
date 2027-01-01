---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0729199a4a0b3c411abf4f31d0ae3386ca887df9af7d8a71707a0d29a106f9ac
title: Prepare Your Google Account for Lightning Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_google_prep_google.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_google_prep_google.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c334cca740286b188e7affa7273df6c2c39dd7396a8fdaaa2de2749b576e818d
description: The IT pro or Google administrator at your company can prepare your Google G Suite account to communicate with Salesforce. Google admins complete these steps by logging in to your company’s Google developer console, Google Cloud Platform, and the Google Admin console.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Prepare Your Google Account for Lightning Sync

The IT pro or Google administrator at your company can prepare your Google G Suite account to communicate with Salesforce. Google admins complete these steps by logging in to your company’s Google developer console, Google Cloud Platform, and the Google Admin console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51918e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51918e81 ">To prepare your G Suite account to communicate with Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51918e81 ">The Owner role on your company’s G Suite account, which gives you
              administrative permissions</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

For more support, refer to Google developer documentation.

1. Log in to Google Cloud Platform (also known as Google Developer console). Create a Google project that is only intended for your Lightning Sync configuration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note When you’re completing setup steps, make sure the Lightning Sync project is always selected on your dashboard. Otherwise, you change settings on your Google account that are unrelated to Lightning Sync.
2. Enable APIs for contacts, events, or both.
    
    1. Go to the APIs & Services Dashboard, and make sure that your Lightning Sync project is selected. To set up reps to sync events, search for Google Calendar™ API and enable it.
    2. Return to the APIs & Services Dashboard. Make sure that your Lightning Sync project is selected. To set up reps to sync contacts, search for Google People API and enable it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note Starting in Spring ’22, Lightning Sync syncs contacts using Google People API, and no longer uses legacy Google Contacts API. For customers who used Lightning Sync for Google before Spring ’22, verify which API Services are enabled, and enable Google People API if needed. See [Google Contacts API Retirement: Details for Einstein Activity Capture and Lightning Sync Users](https://help.salesforce.com/articleView?id=000358504&type=1&mode=1&language=en_US).
3. Create a service account for your Lightning Sync project.
    1. Return to the APIs & Services Dashboard. Make sure that your Lightning Sync project is selected. Create credentials for a service account with the role Project Owner and the key type JSON. A JSON private key for your service account is saved to your computer.
    2. Save the key securely and share it with your Salesforce admin. (But only your Salesforce admin.) Your admin needs the key to complete Lightning Sync setup in Salesforce. To download your key again later, do so from the APIs & Services Dashboard.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)
        
        Important People in possession of your private JSON key have access to your company’s Google account. Therefore, only share the key with team members who need it, and share it via secure pathways. For example, emailing your private key isn’t a good idea.
    3. Go to the IAM & Admin Dashboard and locate the service account for your Lightning Sync project. Copy the client ID (also known the as OAuth 2 Client ID or Unique ID). Keep your Client ID safe but handy, because you need it for the next step.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)
        
        Important Like your private key, keep the client ID for your Lightning Sync service account private and secure.
4. Enable domain-wide delegation and give read-write authorization for contacts, events, or both.
    
    1. Go to the Google Admin console, navigate to the API controls page, and click **Manage Domain-Wide Delegation**.
    2. From the domain-wide delegation page, add an API client. In the Add a New Client window, paste the client ID that you copied from step 3. Then provide the scope of read-write access that you want your service account to have. To let users sync contacts, add the scopes https://www.googleapis.com/auth/contacts. To let users sync events, add https://www.googleapis.com/auth/calendar.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note Starting in Spring ’22, Lightning Sync syncs contacts using Google People API, and no longer uses legacy Google Contacts API. For customers who used Lightning Sync for Google before Spring ’22, verify the scopes that you have set for read-write access, and update them if needed. See [Google Contacts API Retirement: Details for Einstein Activity Capture and Lightning Sync Users](https://help.salesforce.com/articleView?id=000358504&type=1&mode=1&language=en_US).

When you’re finished, Salesforce admins can use the private key that you generated to set up Lightning Sync in Salesforce.