---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6edff8893ab67c6a259a4cb20028026d71b59be0f2b6dae9736c5cf0557e4164
title: Create a Named Credential for Salesforce Contracts Connector for Word Add-in Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_named_credential_for_sf_connector_for_word_add-in_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_named_credential_for_sf_connector_for_word_add-in_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1c9ea0fc2f4ac26c5761dc748bf871c3cd910a9221f2ba6cec42df96ba9161e
description: Create a named credential to connect Salesforce Contracts to External Document Storage. The authenticating user is required to be the same user who created the Microsoft Azure app and to have User Administrator permissions in Azure.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Named Credential for Salesforce Contracts Connector for Word Add-in Manually

Create a named credential to connect Salesforce Contracts to External Document Storage. The authenticating user is required to be the same user who created the Microsoft Azure app and to have User Administrator permissions in Azure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note This step is part of manually integrating [Microsoft 365 Azure with Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integrate_microsoft_365_azure_with_salesforce.htm&type=5&language=en_US). To refer to guided setup, see [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To create Named Credential: | System Administrator with Azure Tenant Administrator access |

1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
2. Click the dropdown next to New, and select **New Legacy**.
    
    Don’t click New.
3. Enter MicrosoftApp as the label.
    
    The Name field automatically gets filled with MicrosoftApp.
4. Enter https://graph.microsoft.com/v1.0 as the URL.
5. Select **Named Principal** as the identity type.
6. Select **OAuth 2.0** as the authentication protocol.
7. Select **MicrosoftApp** as the authentication provider.
    
    Select the Auth.Provider you created while configuring the Auth Provider for Microsoft App..
8. Select **Start Authentication Flow on Save**.
9. Make sure that the **Generate Authorization Header** is selected.
10. Save your changes.
    
    The named credential's authentication status changes to Authenticated after the successful authentication of Microsoft Azure.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note If your Microsoft account is already authenticated in your current browser session, you can successfully authenticate your Named Credential. If not, authenticate your Named Credential by using your Microsoft account credentials.
    
    ![ATL Text: The Authentication Status changes to Authenticated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_microsoft_azure_namedcredential_8.png)

**See Also**

[Configure an Auth Provider for Salesforce Contracts Microsoft Integration](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_an_auth_provider_for_microsoft_app.htm&release=264.0.0&type=5 "Add an Auth Provider credential to establish a secure connection between Salesforce Contracts and Microsoft 365.")

[Create or Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5&language=en_US)

Verify that the named credential is authenticated correctly before proceeding further.