---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b951597420acb81a40c9b672984f525304387c41aab8fdf14b2b3a59296a2b4b
title: UUID Tokens Switched to JWT Access Tokens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_uuid_tokens_switched_to_jwt_access_tokens.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_uuid_tokens_switched_to_jwt_access_tokens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d341e9f78d8988908a0da5e8a5467e0480c3f5fc50077dbcc1a320589029b77b
description: As previously announced in June 2023, Account Manager no longer supports the use of UUID token formats. All new API Clients only support the JWT access token format.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# UUID Tokens Switched to JWT Access Tokens

As previously announced in June 2023, Account Manager no longer supports the use of UUID token formats. All new API Clients only support the JWT access token format.

Starting mid January 2024, API clients that continue to use the UUID access token format will be automatically switched to the JWT token format. Salesforce will time access token switching using a staggered approach. Anytime during this process, you can switch your API client to the JWT token format. When an API client is switched to JWT, Account manager contact users, if set, are notified by email. For more information see [Time to switch to JWT Access Tokens](https://help.salesforce.com/s/articleView?id=000394343&type=1&language=en_US).

See Also

- [Switch to JWT Access Tokens](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_account_manager_switch_to_jwt_access_tokens.htm&type=5&language=en_US)