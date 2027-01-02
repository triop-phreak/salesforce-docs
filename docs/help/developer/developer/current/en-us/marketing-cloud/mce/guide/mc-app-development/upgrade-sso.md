---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15f7811002f760428ec0220b997017f32fe5c2cb4fdab269cdafc83948b6966a
title: Upgrade SSO Claim Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/upgrade-sso.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/upgrade-sso.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd95b18b8dca927e7274c32b047035abea593f4c8fb622ab822c7523f9967fc1
products:
  - Marketing Cloud Engagement
---
# Upgrade SSO Claim Version

The app SSO process uses a JSON Web Token (JWT) to acquire access tokens on behalf of logged-in users.

SSO Claim version 2 provides greater security for your apps because it does not include the access token in the initial request. Apps that use the SSO Claim version 1 should consider upgrading to version 2. When you upgrade versions, update your app so that it no longer sends an access token in its initial request. Use the following example JSON as a guide to update your app to support SSO Claim version 2.

## Decoded JWT before and after Upgrade

![Upgrade SSO Claim Version to v2](https://developer.salesforce.com/media/images/sso_upgrade_v2.png)

## Related Items

- [Single Sign-On](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/single-sign-on.md)
- [Explanation of Decoded JWT](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/explanation-decoded-jwt.md)
