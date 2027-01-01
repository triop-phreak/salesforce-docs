---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b5270faad5ddf047b60a0c5eba43fae36c8c153300a178817afa2abb4c71ccb
title: Create an Account Manager API Client for SCAPI in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_erp_scapi_am_client.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi_am_client.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc67320fbfec848e20b312536017e3744813d112ddf76c45b601ab3e29d6db2c
description: Let Point of Sale search B2C Commerce customers. Create an Account Manager API client with the Salesforce Commerce API role and customer list scopes.
products:
  - Commerce
release: "264"
---
# Create an Account Manager API Client for SCAPI in Point of Sale

Let Point of Sale search B2C Commerce customers. Create an Account Manager API client with the Salesforce Commerce API role and customer list scopes.

- You have the Account Administrator role in Account Manager.
- You use separate API clients for the Salesforce Commerce API (SCAPI) and the Open Commerce API (OCAPI). Don't reuse one client ID for both.

Point of Sale uses the Account Manager API client to get the access token for customer search.

1. Log in to Account Manager. In the left navigation menu, click **API Client**.
2. Click **Add API Client**.
3. In the **Display Name** field, enter a name that identifies the integration, such as POS-SCAPI-Integration.
4. Enter and confirm a strong password.
    
    The password is the client secret for the API client. Use only letters and numbers.
5. Assign your organization to the API client.
    1. In the Organizations section, click **Add**.
    2. Search for your organization, select it, and click **Add**.
6. Assign the Salesforce Commerce API role, and limit the role to your target instances.
    1. In the Roles section, click **Add**, and select **Salesforce Commerce API**.
    2. Next to the Salesforce Commerce API role, click the filter icon. Select the target instances, such as staging, production, or specific realm or tenant IDs.
7. If you use the standard OAuth authorization code flow, add callback URLs in the **Redirect URIs** field, such as https://localhost or your service redirect URI.
8. In the **Default Scopes** field, enter these scopes.
    
    - `mail`
    - `tenantFilter`
    - `roles`
    - `sfcc.customerlists`
    - `sfcc.customerlists.rw`
9. In the **Allowed Scopes** field, enter `sfcc.customerlists` and `sfcc.customerlists.rw`.
10. For **Token Endpoint Auth Method**, select **client\_secret\_post** or **client\_secret\_basic**, depending on your middleware requirements.
11. Click **Save**.
    
    Account Manager generates a unique API client ID.
12. Record the API client ID and password.

Next, create a SLAS client. See [Create a SLAS Private Client for SCAPI in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi_slas_client.htm&release=264.0.0&type=5 "Let Point of Sale log in customers and get customer profiles. Create a private SLAS client with the scopes for trusted system access tokens."). Then configure the SCAPI ERP integration in Point of Sale CMS. See [Configure SCAPI ERP Integration in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi.htm&release=264.0.0&type=5 "Integrate B2C Commerce with Point of Sale by using SCAPI to turn on customer data synchronization and unified commerce capabilities. Configure the ERP connection in the Point of Sale CMS with your B2C Commerce SCAPI credentials.").

For more information on Account Manager API clients, see [Authorization for Admin APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-admin-apis.html) in the B2C Commerce API guide.