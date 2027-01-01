---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4c2657243acd13e107662482e212f2439871addbaa3db4dbaf1f5fdc236b17d
title: Update Microsoft App Registration to Use Minimum-Privilege Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_ms365_minimum_pri_existing_customers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_existing_customers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd967bd3ea1cf73241a00769b990c9b2ee3b11962529daf1b80de3b7f542282a
description: If you previously set up the Microsoft Add-in by using advanced permissions such as Files.ReadWrite.All and User.ReadWrite.All, you can update your app registration to use Sites.Selected, User.Read, and User.ReadBasic.All. This reduces security risks, limits access to specific SharePoint sites, and supports simplified access management without impacting document generation.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Update Microsoft App Registration to Use Minimum-Privilege Permissions

If you previously set up the Microsoft Add-in by using advanced permissions such as Files.ReadWrite.All and User.ReadWrite.All, you can update your app registration to use Sites.Selected, User.Read, and User.ReadBasic.All. This reduces security risks, limits access to specific SharePoint sites, and supports simplified access management without impacting document generation.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To use the guided setup to integrate Microsoft 365 and Azure, see [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6875e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6875e81 ">To modify API permissions and grant site access via Graph Explorer and update
              authentication scopes and app properties:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6875e81 ">
              <p>CLM Admin User</p>
              <p>OR</p>
              <p>Microsoft 365 Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Azure App Registration
                Owner</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Set up your Microsoft app registration to support Salesforce integration for document storage.
- Identify the SharePoint site configured in ExternalDocStorageConfig for document storage.
- Make sure you have access to Microsoft Graph Explorer.

1. Remove write permissions from App Registration.
    1. Log in to Microsoft Azure.
    2. To go to App registrations, search for Azure AD B2C, click Manage, and select App registrations.
    3. Select your Salesforce app.
    4. Go to **API permissions** and remove Files.ReadWrite.All.
    5. Repeat the steps to remove User.ReadWrite.All.
2. Add read permissions.
    1. In **API permissions**, select **Add a permission** > **Microsoft Graph** > **Application permissions**.
    2. Search for and add Sites.Selected, User.Read, and User.ReadBasic.All permissions.
    3. Click **Grant admin consent**.
3. Retrieve your SharePoint site ID.
    1. Go to [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) and log in with your Microsoft credentials.
    2. Set the method to **GET**, API version to **v1.0**, and URL to: `https://graph.microsoft.com/v1.0/me/followedSites`
    3. Run the query and copy the id of the SharePoint site used for document storage.
4. Grant the Microsoft Azure app access to your SharePoint site.
    1. In Graph Explorer, set the method to **POST** and the URL to: `https://graph.microsoft.com/v1.0/sites/<site_id>/permissions`.
    2. Replace <site\_id> with the Share Point site ID.
    3. Go to the **Modify permissions** tab and ensure Sites.FullControl.All consent is provided.
    4. Paste this code in the request body:
        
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
    5. Replace <Application\_Id> with the Client ID from the Azure App Registration's Overview tab.
    6. Go to the **Headers** tab and add: Content-Type: application/json.
    7. Run the query to assign the permissions.
5. Update the scope in Salesforce Auth Provider.
    1. From Setup, in the Quick Find box, enter **Auth. Providers**, and then select **Auth. Providers**.
    2. Edit the relevant Microsoft provider.
    3. Update the scope to: `offline_access openid User.Read User.ReadBasic.All Sites.Selected`.
    4. Save the changes.

After updating the scopes, verify that document generation from Salesforce to the SharePoint site works as expected. Optionally, revoke Sites.FullControl.All from Graph Explorer permissions after site access is confirmed.

#### See Also

- [Microsoft Graph API: Site Permissions](https://learn.microsoft.com/en-gb/graph/api/site-list-permissions?view=graph-rest-1.0&tabs=http)
- [Microsoft Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer)