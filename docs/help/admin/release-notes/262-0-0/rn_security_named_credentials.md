---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b912eae438b8dbb0826cc935488e4eefe897b9356a5ca06752557f45f0223670
title: Named Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_named_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_named_credentials.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ac5fa577180d4ccc3eb7fcf6a2a61e9c138e78df08b5b5d4f75cbefa1eba192
description: When you create an external auth identity provider, the callback URL is constructed using the org’s My Domain name.
products:
  - Cross Cloud
release: "262"
---
# Named Credentials

When you create an external auth identity provider, the callback URL is constructed using the org’s My Domain name.

- **[External Auth Identity Provider Callback URL Uses My Domain](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_named_credentials_xidp_callback_url.htm&release=262.0.0&type=5)**  
    When you create an external auth identity provider, a callback URL is generated for the external system to redirect back to. Now, the callback URL is constructed by using the org’s My Domain name. Instead of the URL https://login.salesforce.com/services/extidp/callback, the callback URL is now https://<my\_domain\_name>/services/extidp/callback. If the external auth identity provider is associated with a managed package, then the callback URL is constructed by using the package namespace.