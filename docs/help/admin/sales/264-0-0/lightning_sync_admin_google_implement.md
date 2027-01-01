---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b61d10ea0e0c94493d3f60eb3ecaa2121f15cc63180b779ef7baf5d7508c5991
title: See the Big Picture for Setting Up Lightning Sync for Google
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_google_implement.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_google_implement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9987d623cbc5b3ba87dbd342ae2a6d2415bf6a44f230ab2797ec3935ac459bf7
description: Salesforce admins can set up Lightning Sync so reps can sync contacts and events between your company’s G Suite account and Salesforce. Salesforce admins and IT pros complete several steps, both from your company’s G Suite account and from Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# See the Big Picture for Setting Up Lightning Sync for Google

Salesforce admins can set up Lightning Sync so reps can sync contacts and events between your company’s G Suite account and Salesforce. Salesforce admins and IT pros complete several steps, both from your company’s G Suite account and from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110081e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110081e81 ">To prepare your G Suite account to communicate with Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110081e81 ">The Owner role on your company’s G Sutie account, which gives you
              administrative permissions</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110081e81 ">To access and edit Lightning Sync
              Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110081e81 ">Customize Application AND Manage Users AND Manage Lightning Sync</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

Complete these steps to set up Lightning Sync for Google.

1. **[Learn About Lightning Sync for Google Features](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_google_overview.htm&release=264.0.0&type=5)**  
    Keep contacts and events in sync between your Google applications and Salesforce. Lightning Sync for Google requires a G Suite account.
2. **[Prepare Your Google Account for Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_google_prep_google.htm&release=264.0.0&type=5)**  
    The IT pro or Google administrator at your company can prepare your Google G Suite account to communicate with Salesforce. Google admins complete these steps by logging in to your company’s Google developer console, Google Cloud Platform, and the Google Admin console.
3. **[Prepare Salesforce for Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_google_prep_sfdc.htm&release=264.0.0&type=5)**  
    After an IT pro or Google administrator has prepared your G Suite account for Lightning Sync, complete the necessary steps to set up Salesforce, too. From Salesforce, first register the Google API site. Then, select settings to connect the applications using OAuth 2.0 for Google.
4. **[Run the Lightning Sync Connection Test for Google Users](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_google_connectivity_test_sfdc.htm&release=264.0.0&type=5)**  
    Run the Lightning Sync connection test to confirm whether you and your IT pros have set up Lightning Sync successfully. Or, run the connection test if Lightning Sync was syncing your reps’ items successfully, but suddenly stops.
5. **[Tell Sales Reps How to Prevent Certain Google Calendar Events from Syncing to Salesforce](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_google_prepare_user_events.htm&release=264.0.0&type=5)**  
    Tell your Lightning Sync users how to manage which of their calendar events sync with Salesforce. We recommend that sales reps prepare events that they don’t want to sync before you kick off the sync process. However, reps can manage which events sync at anytime.
6. **[Define Lightning Sync for Google Settings for Reps](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_gmail_admin_configurations.htm&release=264.0.0&type=5)**  
    After reps prepare their Google Calendar™ events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process for reps, and determines how their contacts and events sync between the two systems.