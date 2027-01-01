---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c257e42fe64c09670f96e1442f7fc0f7511fbe29b1c247343f6ce37471b24a7a
title: Salesforce Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sf_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_connect.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5c7bae28afdbfaf8da9e74313a59726d0212632e415651ed31026b39249d606
description: The cross-org adapter now supports named credentials for authentication.
products:
  - Cross Cloud
release: "262"
---
# Salesforce Connect

The cross-org adapter now supports named credentials for authentication.

- **[Build More Secure Integrations with Cross-Org Adapter Support for Named Credentials](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_connect_xorg_named_credentials.htm&release=262.0.0&type=5)**  
    The Salesforce Connect cross-org adapter now supports named credentials for authentication. The SOAP login() call is being retired, and password authentication, and OAuth 2.0 authentication won't be supported in the future, so we recommend that you migrate any cross-org adapter external data sources to use named credentials, a more robust and secure authentication method.