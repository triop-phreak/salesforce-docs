---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d9e7119e8807df8a51b7f6111f4b6acaa66e1f25ffb138eb84eba7df4ffe33d
title: Configure a Microsoft Azure App for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_microsoft_azure_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_microsoft_azure_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99be7ca02886b5e3f18904d77e53326d6db48a03c617dce468615eed0dd396bd
description: Configure a Microsoft Azure app to establish a connection between Salesforce Contracts and Microsoft 365. To connect Microsoft 365 with other Salesforce products, refer to the Salesforce documentation for that product.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure a Microsoft Azure App for Salesforce Contracts

Configure a Microsoft Azure app to establish a connection between Salesforce Contracts and Microsoft 365. To connect Microsoft 365 with other Salesforce products, refer to the Salesforce documentation for that product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note This step is part of manually integrating [Microsoft 365 Azure with Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integrate_microsoft_365_azure_with_salesforce.htm&type=5&language=en_US). To refer to guided setup, see [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

1. Open [Microsoft Azure](https://portal.azure.com/#home).
2. Log in to your Microsoft Azure account.
3. Go to App registrations.
    
    You can access App registrations in two ways, either from Manage Microsoft Entra ID, click View, and find App registrations under Manage; or search for Azure AD B2C, click Manage, and select App registrations.
4. Click **New Registrations**.
5. Enter the details.
    1. Enter a name for the app.
        
        For example, MicrosoftApp.
    2. For supported account types, select **Accounts in this organizational directory only (Salesforce -SFDC-CLM only - Single tenant)**.
    3. Click **Register**.
        
        ![The Application (client ID), Object ID, and Directory (tenant) ID are visible.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_microsoft_azure_app_register_1.png)
6. Note the Application (client) ID.
7. Add permissions.
    1. Click API permissions.
    2. Click **Add a permission** | **Microsoft Graph** **Delegated permissions**.
    3. In Select permissions, enter Files.ReadWrite.All.
    4. Select **Files.ReadWrite.All permission**, and click **Add permissions**.
    5. Similarly, add these permissions also:
        
        - openId
        - User.ReadWrite.All
        - Offline\_access
    6. To remove the user.read permission, click **…** next to it, and select **Remove**.
    7. Click **Grant admin consent for {TenantName}**.
        
        ![The Grant admin content for {TenantName} link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_grantadminconsentforsalesforce_3.png)
        
        A confirmation window opens.
    8. Click **Yes**.
        
        The status changes to Granted for Salesforce - {TenantName} for all permissions.
        
        ![The status of all the permissions have a green check.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_microsoft_azure_app_grantedadminconsent_4.png)
8. Add the new client secret.
    1. Click **Certificates & secrets**.
    2. Click **New client secret**.
        
        The Add a client secret window opens.
    3. Enter a description for the client secret.
        
        For example, MicrosoftApp.
    4. Enter or select an expiration timeframe.
    5. Click **Add**.
    6. Immediately copy and save the Client Secret Value. Use the copied client secret value while configuring Auth. Provider.
        
        Automatic encryption prevents retrieval of the client secret value. If you don't to save the client secret value immediately, you have to create a new client secret value. ![The Client Secret Value and Secret ID are visible.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_microsoft_azure_app_clientsecretvalue_2.png)