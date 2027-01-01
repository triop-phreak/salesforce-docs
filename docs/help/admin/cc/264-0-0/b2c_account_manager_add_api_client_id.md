---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f52fdab9b7702a04c0f480a9982a386f510fe8c577e6eae3a8c5ad0341aba65
title: Add an API Client in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_add_api_client_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59488b9998d9e099b3cfc3233943f0794a7b4b64f174295a46b747a32b2d55d0
description: Account administrators use Account Manager to create API clients. To access Salesforce Commerce API (Shopper Commerce API [SCAPI] or Open Commerce API [OCAPI]), use an API client. Append the API client ID to the URLs that you use to access these APIs. The On-Demand Sandbox API also requires an API client.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add an API Client in Account Manager for B2C Commerce

Account administrators use Account Manager to create API clients. To access Salesforce Commerce API (Shopper Commerce API \[SCAPI\] or Open Commerce API \[OCAPI\]), use an API client. Append the API client ID to the URLs that you use to access these APIs. The On-Demand Sandbox API also requires an API client.

You can't use the same client ID for SCAPI and OCAPI. Each API framework requires its own client ID. Don't assign the Salesforce Commerce API role to an API client ID for OCAPI.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Starting with Account Manager 3.10, new API clients can only be assigned to one organization. You can't add more organizations to an existing API client. If you have existing API clients assigned to multiple organizations, consider updating them to single-organization assignments. In a later release, all API clients must be migrated to single-organization assignment. For more information, see [Security Updates for Account Manager API Clients Assigned to Multiple Organizations for B2C Commerce](https://help.salesforce.com/s/articleView?id=005316038&type=1&language=en_US).

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **API Client**.
    
    The API Clients page opens, showing a list of API clients. For each client, the page shows the API client ID, the display name, and the status. If an API client is shared across multiple organizations, the display name has an indicator icon (1). Warnings are also shown for shared API clients on the API Client Detail page and when saving changes.
3. To open the Add API Client page, click **Add API Client** (2).
    
    ![API Clients page in Account Manager showing (1) a shared API client and (2) the Add API Client button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/account_manager_shared_client.png)
4. In the **Display Name** field, enter the display name of the client.
5. In the **Password** field, enter the password.
    
    Minimum password requirements:
    
    - Include at least 12 characters. Configure the number of required characters at the organization level.
    - Include three out of four: numbers, symbols, lowercase, uppercase.
    - Can't include part of your name, username, or universally unique identifier (UUID).
6. In the **Confirm Password** field, reenter the password.
    
    The **Access Control** section indicates the status of the API client.
7. In the **Client Authentication Type** section, select an authentication type.
    
    - **Confidential**: For server-based applications that can securely store a client secret.
    - **Public**: For environments where a secret can't be hidden, such as single-page web apps or native mobile and desktop apps. Uses Proof Key for Code Exchange (PKCE) to exchange OAuth tokens securely. You can't assign a role, set a password, or use a JWT public key.
8. In the **Organizations** section, click **Add**.
    
    The Assign Organizations page opens.
9. On the Assign Organizations page, follow these steps:
    1. Search for organizations.
    2. To add the API client to an organization, select the organization's checkbox.
    3. Click **Add**.
10. (Optional) To assign roles to the API client, in the **Roles** section, click **Add**.
    1. To assign Account Manager roles, search for and select roles such as Account Administrator or API Administrator.
    2. To give the API client access to Salesforce Commerce API, search for, select, and add the Salesforce Commerce API role. To specify the required role scope, select the filter icon and select an organization. Enter the instance names and select them. Click **Add**.
11. (Optional) To use a JSON Web Token (JWT) to authenticate the API client instead of using a password, provide a Client JWT Bearer Public Key in the **JWT** field. Enter a PEM-formatted certificate or a Base64-encoded RSA public key, with or without headers. The system checks for correct formatting and valid cryptographic material. To use Access Token format, add a JWT.
12. (Optional) To access B2C Commerce resources using OAuth2 with an API client, provide values in the **OpenID Connect** section.
    
    Use the JWT access token format. UUID isn't supported.
13. **Save** your changes.
    
    Account Manager creates the API client.

#### See Also

- [Enable or Disable an API Client in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_enable_disable_client_id.htm&release=264.0.0&type=5 "Account administrators can use Account Manager to enable or disable an existing API client. Disabling a client blocks its access to the APIs without deleting the client, so you can reenable it later.")
- [Purge an API Client in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_purge_api_client.htm&release=264.0.0&type=5 "B2C Commerce Account Manager administrators can purge API clients that are set to the disabled status for seven days or more.")
- [Time to Switch to JWT Access Tokens](https://help.salesforce.com/s/articleView?id=000394343&language=en_US&type=1)
- [How to Add an API Client in Account Manager](https://www.youtube.com/watch?v=Z3cZlQHWjtM&list=PLFNbZmUNjID7UuW9nGFwbNgAVF3yNlu3v&index=7&pp=iAQB)