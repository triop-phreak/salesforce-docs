---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89644021cb8ec5dc8c8598ca0db603eea02cbe79062b11b57bac94d539a89e79
title: External Auth Identity Provider Callback URL Uses My Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_named_credentials_xidp_callback_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_named_credentials_xidp_callback_url.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be54a9af4634c36f198123202d6b861995f2ca9a8b4fd5f8527441a9e6a94301
description: When you create an external auth identity provider, a callback URL is generated for the external system to redirect back to. Now, the callback URL is constructed by using the org’s My Domain name. Instead of the URL https://login.salesforce.com/services/extidp/callback, the callback URL is now https://<my_domain_name>/services/extidp/callback. If the external auth identity provider is associated with a managed package, then the callback URL is constructed by using the package namespace.
products:
  - Cross Cloud
release: "262"
---
# External Auth Identity Provider Callback URL Uses My Domain

When you create an external auth identity provider, a callback URL is generated for the external system to redirect back to. Now, the callback URL is constructed by using the org’s My Domain name. Instead of the URL https://login.salesforce.com/services/extidp/callback, the callback URL is now https://<my\_domain\_name>/services/extidp/callback. If the external auth identity provider is associated with a managed package, then the callback URL is constructed by using the package namespace.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all orgs) in Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Salesforce is migrating global login endpoints from Salesforce-managed first-party data centers to Hyperforce. See [Salesforce Express Connect (SEC) Users - Prepare for Global Login Changes](https://help.salesforce.com/s/articleView?id=005167236&type=1&language=en_US).

**How:** After you create an external auth identity provider, you can find the callback URL in that auth provider’s detail page in the Identity Provider URLs section.

#### See Also

- [_Knowledge Article_: Salesforce Express Connect (SEC) Users - Prepare for Global Login Changes](https://help.salesforce.com/s/articleView?id=005167236&type=1&language=en_US)
- [_Salesforce Help_: Create or Edit an External Auth Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_auth_identity_provider.htm&type=5&language=en_US)