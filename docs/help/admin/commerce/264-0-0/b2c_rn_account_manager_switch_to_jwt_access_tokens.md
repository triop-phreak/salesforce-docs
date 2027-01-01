---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d6045567733550f5e985b91862714afcaa84f98d867518f25badb0cf4632905
title: Switch to JWT Access Tokens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_account_manager_switch_to_jwt_access_tokens.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_account_manager_switch_to_jwt_access_tokens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffd29df77d593b417061a5f2cd2cd2f9de1e7d237dc50e6314d66c8c777ab8b8
description: Starting Thursday, June 28 2023, Salesforce will no longer support the use of UUID token formats for API Clients in Commerce Cloud Account Manager. New API clients now only support the JWT access token format.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Switch to JWT Access Tokens

Starting Thursday, June 28 2023, Salesforce will no longer support the use of UUID token formats for API Clients in Commerce Cloud Account Manager. New API clients now only support the JWT access token format.

**How:** When an organization has one or more API clients using the UUID access token, a notification banner is displayed in Account Manager. Salesforce recommends that customers update their Access Token Format settings for existing API clients from UUID tokens to JWT tokens. See [Time to switch JWT](https://help.salesforce.com/s/articleView?id=000394343&type=1&language=en_US).

API Clients that continue to use the UUID access token format will be automatically switched to JWT token format. Salesforce will time token switching using a staggered approach. An API client can be switched to the JWT token format at any time during the process. When an API client is switched to JWT, Account Manager contact users are notified by email.