---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 493fa967bdf70545b0dd805ee01362e33adc4eca97c28288e6e161239d442d2e
title: Create a Named Credential for DocuSign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_named_credential_for_docusign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_named_credential_for_docusign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae9ac9ad7ab0f240e18b8cc3523f7941b6ec674bb539ee7e5fa38bbef42bc5e7
description: Add a Named Credential using auth provider information to create a secure connection. Omniscripts and Integration Procedures use these credentials to connect with DocuSign.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Named Credential for DocuSign

Add a Named Credential using auth provider information to create a secure connection. Omniscripts and Integration Procedures use these credentials to connect with DocuSign.

You must add an Auth Provider for DocuSign. For more information, see [Create an Auth Provider for Docusign](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_auth_provider_for_docusign.htm&release=264.0.0&type=5 "Add an Auth Provider credential for DocuSign in Salesforce to create a secure connection. Omnistudio uses these credentials to fetch document templates from DocuSign.").

1. From **Setup**, in the **Quick Find** box, enter Named Credentials, and then select **Named Credentials**.
2. Click the dropdown next to **New**, and select **New Legacy**.
3. For **Label** and **Name**, enter DocuSignAuthProvider.
    
    Make a note of this name, you need to add it in the **Create Electronic Signature Configurations** > **Callout Named Credential Config Type**.
4. For **URL**, enter https://demo.docusign.net for UAT or https://{server}.docusign.net for production.
    
    To find the server name in your DocuSign account, go to **Settings** > **Apps and Keys**. The BaseURI includes the site information.
5. For **Identity Type**, select **Named Principal**.
6. For **Authentication Protocol**, select **OAuth 2.0**.
7. For **Authentication Provider**, select **DocuSign**.
8. For **Scope**, enter refresh\_token full.
    
    Enter the two values separated by a space. These must match the scopes you configured in the auth provider: `refresh_token` enables automatic token renewal and `full` grants full DocuSign API access.
9. Select **Start Authentication Flow on Save**.
10. If **Generate Authorization Header** is not selected, select it.
11. Click **Save**. A DocuSign login page launches in a new tab.
12. From the DocuSign login page, log in to DocuSign.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note If the session is already authenticated with DocuSign Account, then you might not need to log in.

This changes the Named Credential's Authentication Status to Authenticated.