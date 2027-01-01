---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa3110f3c5b64b4333c876f487bcf053a1ef6e83cf8cf5acd1feffee57532196
title: Create a Named Credential for Salesforce Contracts Connector for Word Add-in Manually Through Minimum Privilege Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_ms365_minimum_pri_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7e1dbbe986f4e8a81d3886cc4333c09275db950a6fe937fa73bcc38fe93f878
description: Use a Named Credential with External Document Storage Configuration to ensure all generated contract documents and templates are stored in a single, centralized Microsoft OneDrive location without requiring elevated privileges. Only an Office 365 license needs to be assigned to the integration user.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Named Credential for Salesforce Contracts Connector for Word Add-in Manually Through Minimum Privilege Setup

Use a Named Credential with External Document Storage Configuration to ensure all generated contract documents and templates are stored in a single, centralized Microsoft OneDrive location without requiring elevated privileges. Only an Office 365 license needs to be assigned to the integration user.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54888e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54888e81 ">To create Named Credential:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54888e81 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
2. Click the dropdown next to New, and select **New Legacy**.
3. Enter MicrosoftApp as the label.
    
    The Name field is automatically filled with MicrosoftApp.
4. Enter https://graph.microsoft.com/v1.0 as the URL.
5. Select **Named Principal** as the identity type.
6. Select **OAuth 2.0** as the authentication protocol.
7. Select **MicrosoftApp** as the authentication provider.
    
    Select the Auth.Provider you created while configuring the Auth Provider for Microsoft App.
8. Select **Start Authentication Flow on Save**.
9. Make sure that Generate Authorization Header is selected.
10. Save your changes.
    
    After the successful authentication of Microsoft Azure, the named credential's authentication status changes to Authenticated.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note If your Microsoft account is already authenticated in your current browser session, you can successfully authenticate your named credential. If it isn't, authenticate your named credential by using your Microsoft account credentials.
    
    ![ATL Text: The Authentication Status changes to Authenticated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_microsoft_azure_namedcredential_8.png)

Verify that the named credential is authenticated correctly before proceeding further.

#### See Also

- [Create or Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5&language=en_US)