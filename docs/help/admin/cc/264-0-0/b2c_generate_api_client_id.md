---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1b3a6cc2ea7328457ccc569fb6d24e043d2a8a9506775a038345603533fd3a7
title: Generate an API Client ID for Tableau Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_generate_api_client_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_generate_api_client_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd8b6d7fec252d4144debc15c03a03ad477cbd5db8f04b557d70221c1e0cb5c7
description: To access the Tableau connector, set up an API Client ID in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Generate an API Client ID for Tableau Connector

To access the Tableau connector, set up an API Client ID in B2C Commerce.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Log in to Account Manager.
2. Click **API Client**.
    
    The API Clients page lists the ID, display name, and state for each client.
3. Click **Add API Client**.
4. Complete the API Client information.
    1. In the Display Name field, enter the client display name.
    2. Optionally, enter a description for the API client.
    3. Enter a secure password.
    4. In the Confirm Password field, reenter the password.
    5. Under Organizations, select your organization.
    6. Under Roles, select **Salesforce Commerce API** and add your production instance as a filter.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note Data extraction is allowed only for production instances.
    7. Under OpenID Connect, in the Default Scopes field, enter the tenantFilter (1) and roles (2) literal strings on separate lines. The tenantFilter and roles entries are necessary when using the Authorization Code Flow or OpenID Connect. The Default Scopes field defines the baseline permissions that are granted if the client app makes an authorization request without explicitly specifying any scopes. For more information, see [Roles and Permissions in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_roles_and_permissions.htm&release=264.0.0&type=5 "We recommend limiting access to modules to only users who use the module. To restrict and grant access to modules, use roles and permissions. When you configure roles and permissions properly, a user who logs in to B2C Commerce sees only the modules that their job requires. This approach eliminates confusion and increases security.").
        
        ![Default Scopes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_analytics_defaultscopes.png)
    8. From Token Endpoint Auth Method, select **client\_secret\_post**.
    9. Click **Save**.
        
        The new API Client appears in the API client list for your organization.
5. To view the API Client ID, click the API Client.
    
    To log in to the Tableau Data Connector, use the new Client ID and password.

#### See Also

- [Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_overview.htm&language=en_US)