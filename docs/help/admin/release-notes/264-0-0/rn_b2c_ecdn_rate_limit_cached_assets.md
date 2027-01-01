---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4436d81cfdf17caaffdd83dee96de288869a1476dc5cfd400546e1076a34c36
title: Apply Rate Limiting to Cached Assets in eCDN Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_ecdn_rate_limit_cached_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_ecdn_rate_limit_cached_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7876a53906d70967b21bf5ab5a36c84f52a528247bb2667c5e19a2b5d60b0243
description: When you create or edit an eCDN rate-limiting rule in Business Manager, you can now control whether cached assets count toward the rule’s rate limit. This setting is selected by default, so cached assets count toward the limit and rules created before this change keep their current behavior. Clear the checkbox to apply the rule’s rate limits only to non-cached requests.
products:
  - Cross Cloud
release: "264"
---
# Apply Rate Limiting to Cached Assets in eCDN Rules

When you create or edit an eCDN rate-limiting rule in Business Manager, you can now control whether cached assets count toward the rule’s rate limit. This setting is selected by default, so cached assets count toward the limit and rules created before this change keep their current behavior. Clear the checkbox to apply the rule’s rate limits only to non-cached requests.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, click **App Launcher**, and then select **Administration** | **Sites** | **Embedded CDN Settings**. Configure a zone, open Security Rules, and create or edit a rate-limiting rule. Select the **Also apply rate limiting to cached assets** checkbox to match how you want cached requests counted.

#### See Also

- [_Salesforce Help_: Create a Rate Limiting Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_eCDN_create_rate_limiting_rule.htm&language=en_US)
- [_Salesforce Help_: eCDN Cache Rules and Cache Purge](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_cache_rules_and_purge_overview.htm&language=en_US)
- [_B2C Commerce Solutions Developer Guide_: Caching Strategies for Salesforce B2C Commerce](https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/caching-strategies-sk.html)
- [_B2C Commerce Solutions Developer Guide_: Traffic Management for Flash Sales](https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/traffic-management-sk.html)