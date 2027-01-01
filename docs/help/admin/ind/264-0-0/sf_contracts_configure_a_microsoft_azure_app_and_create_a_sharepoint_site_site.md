---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59d21257276a7ee5376318098ea5b144be8d5c7f6447059ee0c4833b5e01c119
title: Configure a Microsoft Azure App and Create a SharePoint Site Using Guided Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_a_microsoft_azure_app_and_create_a_sharepoint_site_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_a_microsoft_azure_app_and_create_a_sharepoint_site_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73e1b86531d1c8dd84d5211f89ecaba5fc866cafc033270bc546d63ed559d45d
description: Set up a Microsoft Azure app and create a SharePoint site to prepare for integration with Salesforce. This includes generating a client secret, configuring the necessary permissions, and creating a SharePoint site to enable document storage and sharing.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure a Microsoft Azure App and Create a SharePoint Site Using Guided Setup

Set up a Microsoft Azure app and create a SharePoint site to prepare for integration with Salesforce. This includes generating a client secret, configuring the necessary permissions, and creating a SharePoint site to enable document storage and sharing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29955e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29955e69 ">To
              access
              the Microsoft 365 and Azure Integration Guided Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29955e69 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

1. Access the Microsoft Azure Setup:
    1. In the guided setup, click **Set Up a Microsoft Azure App** to expand the step.
        
        ![Setting up a Microsoft Azure App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_set_up_azure_app.png)
    2. Click **Set up a Microsoft Azure App**.
    3. To learn more about the setup, you can either:
        - **See Documentation**: Opens step-by-step documentation to guide you through app setup.
        - **See Video**: [Watch](https://salesforce.vidyard.com/watch/sp7v1G6vTkLgzrfoREVFo4) a tutorial to understand the app setup process.
2. Register a new app in Microsoft Azure:
    
    The integration user can register the app and configure API permissions, but only a Global Administrator can provide admin consent.
    
    1. Log in to your Microsoft Azure account.
    2. To go to App registrations, search for Azure AD B2C, click **Manage**, and select **App registrations**.
    3. Click **New Registration** and enter the details:
        - Enter a name for the app. For example, MicrosoftApp.
        - For supported account types, select **Accounts in this organizational directory only (Salesforce -SFDC-CLM only - Single tenant)**.
        - Click **Register**.
    4. Note the **Application (client) ID**.
3. Add permissions:
    1. Go to **API permissions** and click **Add a permission** > **Microsoft Graph** > **Delegated permissions**.
    2. In Select permissions, enter these permissions:
        - offline\_access
        - openId
        - User.ReadBasic.All
        - Sites.Selected
        - mail.send
        - Sites.Read.All
        - User.Read
    3. Click … next to User.Read and select Remove, since the previous step provides the higher permission User.ReadWrite.All.
    4. Click **Grant admin consent for {TenantName}**, confirm the consent in the popup, and make sure that the status changes to Granted.
        
        The integration user can only register the app but can’t grant admin consent. You may be prompted to request consent from a Global Administrator, who will receive an email with the request details to provide the required consent. Whether this step is necessary depends on the security policies of the customer's Microsoft tenant. In some cases, consent may have already been granted or the tenant may allow users to grant consent without admin approval. You can check whether Admin consent is required by referring to the Admin consent required column under API permissions. After the permission is granted, the Status updates to Granted for Salesforce – {tenant name}.
4. Add a client secret:
    1. Go to **Certificates & secrets** and click **New client secret**.
    2. In the Add a client secret window:
        - Enter a description (for example, MicrosoftApp).
        - Select an expiration timeframe and click **Add**.
        - Copy and save the Client Secret Value immediately, as it cannot be retrieved later. If lost, you must create a new client secret.
5. Create a new SharePoint site or use an existing SharePoint site:
    
    The Microsoft Graph API returns only the SharePoint sites you’ve followed. To use an existing site, make sure you’re following it in SharePoint so it appears in the site list.
    
    1. To create a new site, log in to OneDrive and go to SharePoint.
    2. Click **Create site** | **Team site**.
    3. Enter a site name without any spaces, and click **Next**.
    4. Search for and select the admin user.
        
        Add only the Microsoft Admin as a member to maintain document security.
    5. Click **Finish**.
6. Retrieve your SharePoint site ID:
    1. Go to [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) and log in with your Microsoft credentials.
    2. Set the method to **GET**, API version to **v1.0**, and URL to: `https://graph.microsoft.com/v1.0/me/followedSites`
    3. Run the query and copy the id of the SharePoint site used for document storage.
7. Grant Microsoft Azure app access to your SharePoint site:
    1. In **Graph Explorer**, set method to **POST** and URL to: `https://graph.microsoft.com/v1.0/sites/<site_id>/permissions`. Replace <site\_id> with the ID from the previous step.
    2. Go to the **Modify permissions** tab and ensure Sites.FullControl.All consent is provided.
    3. In the request body, paste:
        
        ```
        {
          "roles": ["write"],
          "grantedToIdentities": [{
            "application": {
              "id": "<Application_Id>",
              "displayName": "Salesforce App"
            }
          }]
        }
        ```
    4. Replace <Application\_Id> with the Client ID from the Azure App Registration's Overview tab.
    5. Go to the **Headers** tab and add: Content-Type: application/json.
    6. Run the query to assign permissions.
8. Complete the step in the Guided Setup:
    1. Select the checkbox and click **Mark as Done**.
        
        The system automatically creates the Microsoft 365 Guided Setup Permission set when the admin completes the guided setup. It assigns the permission set only to the user who runs this guided setup.