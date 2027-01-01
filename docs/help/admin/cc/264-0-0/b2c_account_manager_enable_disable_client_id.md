---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0382a31b0759f25102d9675b1994e68ce6223b065e5a37739016755b1877e47
title: Enable or Disable an API Client in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_enable_disable_client_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_enable_disable_client_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b34cd67ada7dbaa1ce911a6442d5bcdbd1e4eb9ba992955ffd79117a88854a0
description: Account administrators can use Account Manager to enable or disable an existing API client. Disabling a client blocks its access to the APIs without deleting the client, so you can reenable it later.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enable or Disable an API Client in Account Manager for B2C Commerce

Account administrators can use Account Manager to enable or disable an existing API client. Disabling a client blocks its access to the APIs without deleting the client, so you can reenable it later.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **API Client**.
    
    The API Clients page opens, showing a list of API clients. For each client, the page shows the API client ID, display name, and status.
3. Click the ID of the API client you want to enable or disable.
    
    The API Client page opens.
4. In the **Access Control** section, select **Enabled** to enable the API client, or deselect it to disable the client.
5. Click **Save**.

#### See Also

- [Add an API Client in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&release=264.0.0&type=5 "Account administrators use Account Manager to create API clients. To access Salesforce Commerce API (Shopper Commerce API [SCAPI] or Open Commerce API [OCAPI]), use an API client. Append the API client ID to the URLs that you use to access these APIs. The On-Demand Sandbox API also requires an API client.")
- [Purge an API Client in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_purge_api_client.htm&release=264.0.0&type=5 "B2C Commerce Account Manager administrators can purge API clients that are set to the disabled status for seven days or more.")