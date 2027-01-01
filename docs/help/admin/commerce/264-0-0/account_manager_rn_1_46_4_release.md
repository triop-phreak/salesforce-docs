---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c94ed89b3f5c9ed98183d4388088df994078c7ec23ae0b44546d6451f89b8f8e
title: Account Manager 1.46.4
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_46_4_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_46_4_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6676fdbc37b305012a07a32d2a56c9cc70efdb090194955a44379154fbd83804
description: "The B2C Commerce Account Manager 1.46.4 is available on March 5, 2025. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.46.4

The B2C Commerce Account Manager 1.46.4 is available on March 5, 2025. This release delivers:

- Security Fixes
- Bug Fixes

- **[Purge API Clients from Account Manager](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_purge_api_clients.htm&release=264.0.0&type=5)**  
    Account administrators can now purge an API client after the API Client’s status is set to disabled for seven days. The wait period prevents any unexpected business disruptions caused by an unintentional immediate purge of an API Client. Before the wait period ends, the purge option isn't active.
- **[Update OAuth Endpoints](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_tokenendpoint_disabled.htm&release=264.0.0&type=5)**  
    Salesforce has disabled the `/tokeninfo` endpoint in Account Manager. Use the `/dwsso/oauth2/introspect` endpoint for token validation. In addition, Salesforce will deprecate the `/dw/oauth2` endpoint starting June 30th, 2025. Use `/dwsso/oauth2` for OAuth operations to ensure continued secure access.