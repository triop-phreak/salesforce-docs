---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d36c05d1a3d4421bb3b0b5dfc12dc402f4acf02524f984cbbd7070117b3f5fd5
title: Configure an Auth Provider for Salesforce Contracts Using Guided Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_an_auth_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_an_auth_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1258ff1ca12dbe6a3442d46c40c3d7b266c78b37ad9c4c1258acdbe699a93df3
description: Set up an Auth Provider in Salesforce to establish a secure connection with Microsoft 365 and Azure. This process includes creating or selecting an auth provider, configuring the callback URL, managing email notificatinos, and testing the connection to ensure successful integration.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure an Auth Provider for Salesforce Contracts Using Guided Setup

Set up an Auth Provider in Salesforce to establish a secure connection with Microsoft 365 and Azure. This process includes creating or selecting an auth provider, configuring the callback URL, managing email notificatinos, and testing the connection to ensure successful integration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50421e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50421e69 ">To access the Microsoft 365 and Azure Integration Guided Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50421e69 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note Avoid refreshing your browser during the guided setup, as doing so may disrupt the Auth Provider configuration.

1. In the guided setup, access the Auth Provider Setup by expanding **Set Up the Auth Provider**.
    
    ![Setting up the Auth Provider](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_set_up_auth_provider.png)
2. Create or select an Auth Provided:
    1. To create a **New Auth Provider**:
        - Click **New Auth Provider**.
        - In the **Authentication Provider Details**, enter:
            
            - **Name:** Enter an auth provider name.
            - **Consumer Key:** Enter your Azure App’s Application (client) ID.
            - **Consumer Secret:** Enter your Azure App’s Client Secret Value.
            - **Execute Registration As:** Select your system admin account.
            
            ![Adding auth provider details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_add_auth_provider.png)
    2. To select an existing auth provider:
        
        If you select an existing auth provider, only auth providers previously created for the Microsoft 365 integration are available.
        
        - Click **Existing Auth Provider**.
        - In the **Name**, select an auth provider name.
3. Configure the callback URL:
    1. In the Guided Setup, click the copy icon to copy the callback URL.
        
        ![Copying callback URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_copy_callback_url.png)
    2. Open your Microsoft Azure account, and click Overview.
    3. Click **Add a Redirect URL** next to Redirect URLs.
    4. Select **Add a platform** \> **Web**.
    5. Paste the callback URL in Redirect URIs.
    6. Select **Access tokens** (used for implicit flows) and **ID tokens** (used for implicit and hybrid flows)
    7. Click **Configure**.
    8. If you have set up a partner community, go to the Auth Provider in Salesforce org.
    9. From the Experience Cloud Sites section, copy the callback URL.
    10. Open your Microsoft Azure account, and click **Authentication**.
    11. Go to **Web** > **Redirect URLs**, and click **Add URL**.
    12. Enter the Experience Cloud Site callback URL (copied previously), and save your changes.
4. Test the Connection:
    
    When testing the connection, you'll be prompted to provide a business justification and must request consent from a Global Administrator. The Global Administrator will receive an email with the request details and can grant the required consent. If you continue to [set up a Named Credential](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_a_named_credential.htm&language=en_US&type=5) without obtaining consent, you'll see the same consent prompt again during the Named Credential authentication step, where you'll need to provide the business justification once more.
    
    1. Click **Test Connection** to verify the configuration.
        
        ![Testing the connection between Salesforce and Microsoft 365 and Azure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_test_connection.png)
    2. Confirm that all details, such as name, provider, and ID, are correctly populated. If the details that appear are similar to the following image, select **Yes**.
    3. If you encounter an error, select **No**. Check the error messages and follow the steps mentioned in the Guided Setup to resolve each issue.
        
        ![Resolving any issues with the connection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_fix_errors.png)
    4. To test the connection after you fix the errors, click **Test Connection**. To reset Auth Provider details, click **Start Over**.
    5. Test the connection and, when the connection is successful, click **Mark as Done**.

- **[Disable Automatic Synchronization of Username and Email Address Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_disable_automatic_synchronization_of_username_and_email_address.htm&release=264.0.0&type=5)**  
    By default, when you link Salesforce to Microsoft Azure, Salesforce automatically updates your Salesforce username and email address with your Microsoft Azure account details. You can turn off this automatic update to retain the username and email address that you have used in Salesforce.