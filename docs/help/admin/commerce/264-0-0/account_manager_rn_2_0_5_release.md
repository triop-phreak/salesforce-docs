---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da09e9ec66d8386fede5783a87fe02ef2d7df29a39fe16aa44f896fae7524867
title: Account Manager 2.0.5
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_2_0_5_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_2_0_5_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b766ca0e83abfa778a89a28b282b164e11357b642dad153b23a666a60032906a
description: "The B2C Commerce Account Manager 2.0.5 is available on April 2, 2025. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 2.0.5

The B2C Commerce Account Manager 2.0.5 is available on April 2, 2025. This release delivers:

- Security Fixes
- Bug Fixes
- Infrastructure updates

- **[Identify Uninvited Account Manager Users with the External User List](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_external_users_list.htm&release=264.0.0&type=5)**  
    You can now use the External User tab in Account Manager to view and manage uninvited users who still have access to your Business Manager instances. Account Manager administrators can decide to either revoke their access or invite them to join your organization.
- **[Update Your Account Manager Login Experience](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_am_login_change.htm&release=264.0.0&type=5)**  
    As part of the Account Manager infrastructure upgrade, Salesforce is updating the Uniform URL path and attribute values for the Account Manager login page. This change doesn’t affect the domain name. You can still use https://account.demandware.com/ to access Account Manager.
- **[Update OAuth Endpoints](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_oauth_endpoint_disabled.htm&release=264.0.0&type=5)**  
    Salesforce has disabled the `/tokeninfo` endpoint in Account Manager. Use the `/dwsso/oauth2/introspect` endpoint for token validation.