---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9c823c8e0116d63611ac57f7c73d36e2df3f78f98acad8d3be8f4efc1d446eb
title: Purge an API Client in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_purge_api_client.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_purge_api_client.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a629327aa06472217d1820ab701040b75f163d5eac13b9add42b16671be2991c
description: B2C Commerce Account Manager administrators can purge API clients that are set to the disabled status for seven days or more.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Purge an API Client in Account Manager for B2C Commerce

B2C Commerce Account Manager administrators can purge API clients that are set to the disabled status for seven days or more.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note API clients disabled before the purge feature was turned on aren't subject to the seven-day wait period and can be purged.

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **API Client**.
3. In the **Action** column for the disabled API client, click **Purge**.
    
    If the purge option isn't available, disable the API client. Allow for the seven-day wait period and retry. See [Enable or Disable an API Client in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_enable_disable_client_id.htm&release=264.0.0&type=5 "Account administrators can use Account Manager to enable or disable an existing API client. Disabling a client blocks its access to the APIs without deleting the client, so you can reenable it later.").

#### See Also

- [Add an API Client in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&release=264.0.0&type=5 "Account administrators use Account Manager to create API clients. To access Salesforce Commerce API (Shopper Commerce API [SCAPI] or Open Commerce API [OCAPI]), use an API client. Append the API client ID to the URLs that you use to access these APIs. The On-Demand Sandbox API also requires an API client.")
- [Enable or Disable an API Client in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_enable_disable_client_id.htm&release=264.0.0&type=5 "Account administrators can use Account Manager to enable or disable an existing API client. Disabling a client blocks its access to the APIs without deleting the client, so you can reenable it later.")
- [Track API Client Activity with Last Authentication Date](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_track_api_client_last_authentication_date.htm&language=en_US&type=5)