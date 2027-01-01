---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 701d72b4d40ca748283daf83489bfdc4b9ad4401217e910c440b04ccad5bbaa7
title: Upgrade Lightning Sync from Exchange Web Services to Microsoft Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_ews_to_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_ews_to_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be2120c07c65b3a20f297fe5fe0025d42dd4f21088104cf51dc69db58de8c340
description: Microsoft announced the retirement of Exchange Web Services (EWS) for Microsoft Office 365 starting October 2026. Lightning Sync configurations that use EWS won’t sync data after this retirement. To avoid service disruption, upgrade to the Microsoft Graph authentication method in Lightning Sync setup now.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Upgrade Lightning Sync from Exchange Web Services to Microsoft Graph

Microsoft announced the retirement of Exchange Web Services (EWS) for Microsoft Office 365 starting October 2026. Lightning Sync configurations that use EWS won’t sync data after this retirement. To avoid service disruption, upgrade to the Microsoft Graph authentication method in Lightning Sync setup now.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d149509e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149509e81 ">To access and edit Lightning Sync setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149509e81 ">
              <p>Manage Users</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Lightning Sync</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, confirm that your Azure admin has granted org-wide Microsoft Graph API access and permissions. See [App ID for Microsoft Graph Authentication](https://help.salesforce.com/s/articleView?id=sales.activity_capture_graph_api.htm&type=5&language=en_US). The admin setting up the connection from Microsoft required a DirectoryRole of a Global Admin, Cloud Application Admin, or Application Admin permission.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Einstein Activity Capture and Lightning Sync use the same app ID links for Microsoft Graph authentication.

You can’t migrate Lighting Sync to Einstein Activity Capture if EWS is your authentication method. You must upgrade to Microsoft Graph before you can migrate to Einstein Activity Capture.

1. From Setup, in the Quick Find box, enter Sync. Then, select **Outlook Integration and Sync**.
2. In the Lightning Sync section, click **Upgrade to Miscrosoft Graph**.![Upgrade from EWS to Graph with the flow found on the Lightning Sync settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/ls_ews_to_graph.png)
3. In the Authentication Mapping window, click **Next**.
4. In the Connect Salesforce to Microsoft Office 365 window, click **Log In**. ![Log in to your Microsoft account to connect.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/ls_ews_to_graph_login.png)
5. In the Microsoft authentication window, log in. Your tenant ID is automatically added to the Salesforce upgrade window.
6. Optionally, test the connection.
7. Click **Finish** to complete the upgrade to Microsoft Graph.![Click Finish to close the window and run the upgrade to Microsoft Graph for Lightning Sync.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/ls_ews_to_graph_finish.png)

Microsoft 365 authentication upgrades to Microsoft Graph for the entire org. No action is needed from individual users.

When you’re done, you can continue to use Lightning Sync, but we recommend migrating to Einstein Activity Capture. Lightning Sync is scheduled to retire on January 28, 2028.