---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 559bac217bffbafa8c1dee056b3465aa1465206a80864ea8084fdf4c9c2c3ebb
title: Update OAuth Endpoints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_tokenendpoint_disabled.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_tokenendpoint_disabled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9129b781626bd74ec8fc4e5ae38766be37bd6579bfcee70a33cf412bfb4f499a
description: Salesforce has disabled the /tokeninfo endpoint in Account Manager. Use the /dwsso/oauth2/introspect endpoint for token validation. In addition, Salesforce will deprecate the /dw/oauth2 endpoint starting June 30th, 2025. Use /dwsso/oauth2 for OAuth operations to ensure continued secure access.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Update OAuth Endpoints

Salesforce has disabled the `/tokeninfo` endpoint in Account Manager. Use the `/dwsso/oauth2/introspect` endpoint for token validation. In addition, Salesforce will deprecate the `/dw/oauth2` endpoint starting June 30th, 2025. Use `/dwsso/oauth2` for OAuth operations to ensure continued secure access.

**When:** The `/tokeninfo` endpoint is disabled. The `/dw/oauth2` endpoint will be deprecated starting March, 2026

**Why:** The deprecation of `/dw/oauth2` removes an unnecessary redirect and simplifes the platform. The `/dwsso/oauth2/introspect` endpoint reduces the risk of unauthorized access and improves overall platform security.

#### See Also

- [Deprecation Notice for /tokeninfo and /dw/oauth2 endpoints for Commerce Cloud B2C platform's Account Manager](https://help.salesforce.com/s/articleView?id=000927357&language=en_US&type=1)