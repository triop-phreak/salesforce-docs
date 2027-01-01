---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d22043e940567b520f4f87af8f71820f1269bb28afd39b692ef67ff61dff3969
title: Salesforce Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sf_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52085c78a73dcf5bdcb4e9f37caf49746fc9df91df3cadc020c536790f4d6926
description: The cross-org adapter now supports named credentials for authentication.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Connect

The cross-org adapter now supports named credentials for authentication.

- **[Salesforce Connect Cross-Org Adapter Legacy Authentication Is Being Retired (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_connect_xorg_legacy_auth_retiring_ru.htm&release=264.0.0&type=5)**  
    The password and OAuth 2.0 authentication methods for the Salesforce Connect cross-org adapter are being retired. These authentication methods rely on the SOAP login() call, which is being retired. The cross-org adapter now supports named credentials for authentication. Migrate any cross-org adapter external data sources to use named credentials, a more robust and secure authentication method.