---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d41b80c73034504878d41d68e7224a9f1a30c75abf7836144fbaa833d2eac4bc
title: Protect Logins with Leaked Credentials Detection Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_ecdn_leaked_credentials_detection.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_ecdn_leaked_credentials_detection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31bc27a481cf648ca08773c16926d10b9c25ca43e87b38df7ccd55438c964222
description: The WAFv2 Exposed Credentials Check managed ruleset is deprecated and was removed from Embedded CDN Settings. To detect and act on login attempts that use leaked credentials, add the Leaked Credentials Detection fields to a custom firewall rule or a rate-limiting rule.
products:
  - Cross Cloud
release: "264"
---
# Protect Logins with Leaked Credentials Detection Rules

The WAFv2 Exposed Credentials Check managed ruleset is deprecated and was removed from Embedded CDN Settings. To detect and act on login attempts that use leaked credentials, add the Leaked Credentials Detection fields to a custom firewall rule or a rate-limiting rule.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, click **App Launcher**, and then select **Administration** | **Sites** | **Embedded CDN Settings**. Locate a zone that relied on Exposed Credentials Check, click **Configure Zone**, and create a custom firewall rule or a rate-limiting rule that uses the Leaked Credentials Detection fields.

#### See Also

- [_Salesforce Help_: eCDN WAF Managed Rulesets](https://help.salesforce.com/s/articleView?id=cc.b2c_waf_managed_rulesets.htm&language=en_US)
- [_Salesforce Help_: Create a Custom Firewall Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_create_eCDN_firewall_rule.htm&language=en_US)
- [_Salesforce Help_: Create a Rate Limiting Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_eCDN_create_rate_limiting_rule.htm&language=en_US)