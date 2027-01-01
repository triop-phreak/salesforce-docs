---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09f6fb81855f71da3ff9e082b1cbb2a84c8bdce56135c37975d32017640431b9
title: Create an Auth Provider for DocuSign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_an_auth_provider_for_docusign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_auth_provider_for_docusign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58ee141cacdfdc8724d6c98a883f49e0f243b17d97281511b1da576e631fb069
description: Add an Auth Provider credential for DocuSign in Salesforce to create a secure connection. Omnistudio uses these credentials to fetch document templates from DocuSign.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create an Auth Provider for DocuSign

Add an Auth Provider credential for DocuSign in Salesforce to create a secure connection. Omnistudio uses these credentials to fetch document templates from DocuSign.

Before you begin, complete these steps in your DocuSign account. You need the Integration Key and Secret Key values to configure the auth provider in Salesforce.

- Create a DocuSign developer account if you don't have one. See [DocuSign Developer Quickstart](https://developers.docusign.com/docs/esign-rest-api/quickstart/).
- From your DocuSign account, go to **Settings** > **Apps and Keys** and create an application that uses **Authorization Code Grant** as the authentication type. See [Apps and Keys](https://support.docusign.com/s/document-item?language=en_us&rsc_301&bundleid=pik1583277475390&topicid=pmp1583277397015.html&_lang=enus).
- Copy the **Integration Key** for your application. You enter this value as the Consumer Key in Salesforce.
- Add a **Secret Key** for your application and copy it. You enter this value as the Consumer Secret in Salesforce.

After completing those prerequisites, follow these instructions to complete the auth providers set up for DocuSign:

1. In your Salesforce org, from Setup, enter Auth. Providers in the Quick Find box, then select **Auth. Providers**.
2. Click **New**, and select **Open ID Connect**.
3. Name the Auth Provider DocuSign, and enter DocuSign in the **URL Suffix** field.
4. In the **Consumer Key** field, enter your DocuSign App's Integration Key.
5. For **Consumer Secret**, enter your DocuSign App's Secret Key.
6. For Authorize Endpoint URL, enter https://account-d.docusign.com/oauth/auth for developer account, and https://account.docusign.com/oauth/auth for production account.
7. For the Token Endpoint URL, enter https://account-d.docusign.com/oauth/token for developer account, and https://account.docusign.com/oauth/token for production account.
8. For **Default Scopes**, enter refresh\_token full.
    
    Enter the two values separated by a space. The `refresh_token` scope allows the connection to renew automatically without re-authentication. The `full` scope grants full API access to DocuSign.
9. Select **Send access token in the header**.
10. Select **Include Consumer Secret in API Responses**.
11. Click **Save**. This saves your auth provider and generates Salesforce Configuration URLs.
12. Copy the **Callback URL**.
13. From your DocuSign account, in the App Details panel, click **Edit**.
14. For **Redirect URIs**, paste the Callback URL.
15. Click **Save**.