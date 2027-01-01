---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b712a3a0847bfb725eead4b0f88a53a4f1baec81aef5f4c02527305c9e880710
title: Configure a Microsoft Azure App Manually Through Minimum Privilege Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_ms365_minimum_pri_azure_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_azure_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46cd609d3756e55b2559c8406597bb03c491046f4d03e7fa420d067764a61b2e
description: Configure a Microsoft Azure app to establish a connection between Salesforce and Microsoft.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure a Microsoft Azure App Manually Through Minimum Privilege Setup

Configure a Microsoft Azure app to establish a connection between Salesforce and Microsoft.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55435e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55435e81 ">To configure a Microsoft Azure App:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55435e81 ">User without admin privileges in Azure</td>

          </tr>
        </tbody>
      </table>

1. Open [Microsoft Azure](https://portal.azure.com/#home).
2. Log in to your Microsoft Azure account.
3. To go to App registrations, search for Azure AD B2C, click **Manage**, and select **App registrations**.
4. Click **New Registrations**.
5. Enter the details.
    1. Enter a name for the app.
        
        For example, MicrosoftApp.
    2. For supported account types, select **Accounts in this organizational directory only (Salesforce -SFDC-CLM only - Single tenant)**.
    3. Click **Register**.
        
        ![The Application (client ID), Object ID, and Directory (tenant) ID are visible.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_microsoft_azure_app_register_1.png)
6. Note the Application (client) ID.
7. Add permissions.
    1. Click **API permissions**.
    2. Click **Add a permission** | **Microsoft Graph** **Delegated permissions**.
    3. In Select permissions, enter Sites.Selected.
    4. Select **Sites.Selected** permission, and click **Add permissions**.
    5. Similarly, add these permissions.
        
        - openId
        - Offline\_access
        - User.Read
        - User.Read Basic.All
    6. Request your Global Administrator to grant consent for the permissions you added, by clicking **Grant admin consent for {TenantName}**.
        
        ![The Grant admin content for {TenantName} link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_msaddin_minimum_priv_f.jpg)
        
        When the Global Administrator clicks Yes, the status changes to Granted for Salesforce - {TenantName} for all permissions.
    7. Verify that the status has changed to Granted for Salesforce - {TenantName} for all permissions.
        
        ![The status of all the permissions have a green check.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_msaddin_minimum_priv_g.jpg)
8. Add the new client secret.
    1. Click **Certificates & secrets**.
    2. Click **New client secret**.
        
        The Add a client secret window opens.
    3. Enter a description for the client secret.
        
        For example, MicrosoftApp.
    4. Specify an expiration timeframe.
    5. Click **Add**.
        
        A client secret value gets created.
    6. Immediately copy and save the Client Secret value.
        
        If you don't save the client secret value immediately, you need to create a new value. You need this copied client secret value while configuring Auth. Provider. Automatic encryption prevents retrieval of the client secret value. ![The Client Secret Value and Secret ID are visible.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_microsoft_azure_app_clientsecretvalue_2.png)