---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86b53350498be192b38f80cca518224e7f68048a279f9fd9696251993cd2b5fe
title: Use Multiple Hostnames and Locales in Hybrid Auth Redirect URIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_b2c_hybrid_auth_multiple_hostnames.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_hybrid_auth_multiple_hostnames.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c18f5ee63a40473d82fa3e86967730124326cdac8f063d57cbbe7260fd3f0b57
description: You can now configure multiple hostnames and locales for hybrid authentication (Hybrid Auth) redirect URIs. Support Social Login and third-party identity provider logins in SFRA pages by setting redirect URIs that use subdomains, locales, or locale-mapped domains.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use Multiple Hostnames and Locales in Hybrid Auth Redirect URIs

You can now configure multiple hostnames and locales for hybrid authentication (Hybrid Auth) redirect URIs. Support Social Login and third-party identity provider logins in SFRA pages by setting redirect URIs that use subdomains, locales, or locale-mapped domains.

**Where:** This change applies to B2C Commerce.

**When:** In Business Manager, update your Hybrid Auth configuration to include the necessary hostnames and locale-specific paths for your redirect URIs. Separate redirect URI variations by using the pipe delimiter.

#### See Also

- [_Salesforce Developers_: Hybrid Authentication](https://developer.salesforce.com/docs/commerce/commerce-api/guide/hybrid-authentication.html)