---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1cd98c7639f0e3c7560e694430ac947f08226d57b1a401c50e8c9ac9b0dcdc5
title: API Clients in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_api_clients.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_api_clients.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a281eddf552207e3c01a68b892779eea0507bba2e7ace74b77742e141d8ad307
description: Use an API client to access Salesforce Commerce API (Shopper Commerce API [SCAPI]), Open Commerce API (OCAPI), and the On-Demand Sandbox API. Account administrators create and manage API clients in Account Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# API Clients in Account Manager for B2C Commerce

Use an API client to access Salesforce Commerce API (Shopper Commerce API \[SCAPI\]), Open Commerce API (OCAPI), and the On-Demand Sandbox API. Account administrators create and manage API clients in Account Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

An API client has a lifecycle. After you add an API client, you can disable it to block its access to the APIs without deleting it, and enable it again later. You can purge an API client only after it has been disabled for seven days or more. The wait period prevents accidental purging that can impact your business.

The API Client Detail page shows the last authenticated date for each API client. This date tells you when an API client last used valid credentials to get an access token. Use it to monitor API client activity and find inactive API clients. For security reasons, Salesforce recommends disabling and purging API clients that aren't in use.

B2C Commerce started tracking last authentication values for API clients on August 14, 2024. If an API client's last authentication value is empty, it hasn't been used since before August 14, 2024.

- **[Add an API Client in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&release=264.0.0&type=5)**  
    Account administrators use Account Manager to create API clients. To access Salesforce Commerce API (Shopper Commerce API \[SCAPI\] or Open Commerce API \[OCAPI\]), use an API client. Append the API client ID to the URLs that you use to access these APIs. The On-Demand Sandbox API also requires an API client.
- **[Enable or Disable an API Client in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_enable_disable_client_id.htm&release=264.0.0&type=5)**  
    Account administrators can use Account Manager to enable or disable an existing API client. Disabling a client blocks its access to the APIs without deleting the client, so you can reenable it later.
- **[Purge an API Client in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_purge_api_client.htm&release=264.0.0&type=5)**  
    B2C Commerce Account Manager administrators can purge API clients that are set to the disabled status for seven days or more.