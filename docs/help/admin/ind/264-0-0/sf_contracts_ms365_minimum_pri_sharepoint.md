---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7243245250103214bb2df3929da282fe9e5a861cd031ea73e7b4179e16bc6d94
title: Create a SharePoint Site Manually Through Minimum Privilege Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_ms365_minimum_pri_sharepoint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_sharepoint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 647819c3f7dd612e7225c5aad0143cd33aaa4449e72b9f015159feec550fd3c1
description: Create a SharePoint site to store document templates and contract documents. When you create a SharePoint site, use the same user details that you used for creating the Azure app. To use an existing site, make sure you’re following it in SharePoint so it appears in the site list.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a SharePoint Site Manually Through Minimum Privilege Setup

Create a SharePoint site to store document templates and contract documents. When you create a SharePoint site, use the same user details that you used for creating the Azure app. To use an existing site, make sure you’re following it in SharePoint so it appears in the site list.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To use a guided setup to integrate Microsoft 365 and Azure, see [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17369e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17369e81 ">To create a site in SharePoint:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17369e81 ">User without admin privileges in Azure</td>

          </tr>
        </tbody>
      </table>

1. Create a SharePoint site.
    1. Log in to your [OneDrive](https://www.microsoft.com/en-gb/microsoft-365/onedrive/online-cloud-storage) account.
    2. Click ![Apps Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_apps_icon_11.png), and then click **SharePoint**.
    3. Click **Create site**, and then click **Team site**.
    4. Enter a site name without any spaces.
    5. Click **Next**.
    6. To add members, search for and select the admin user.
        
        Users added to the site have access to all the folders and documents saved on the site. Salesforce recommends only the Microsoft Admin to be a member to preserve the integrity of the documents.
    7. Click **Finish**.
2. Extract the drive ID.
    1. Go to [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) and log in with your Microsoft credentials.
        
        When retrieving the site ID in Microsoft Graph Explorer, sign in with the same least-privilege integration user.
    2. In the Request body, select **GET**, **v1.0**, and to retrieve your site details, paste `https://graph.microsoft.com/v1.0/me/followedSites`.
    3. Click **Run query**.
    4. From the Response, copy and save the site ID for the SharePoint site that you created earlier.
        
        ![The Site ID is visible.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_siteid_9.png)
    5. In the graph-explorer, select **GET**, v1.0, and paste `https://graph.microsoft.com/v1.0/sites/<SITE ID>/drives`.
    6. Replace the <Site ID> placeholder with the site ID that you copied in step 2d.
    7. Click **Run query**.
    8. From the Response, copy and save the drive ID. Use the drive ID while configuring the external document storage.
        
        ![The document storage ID is visible.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_driveid_10.png)