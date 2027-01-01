---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f170e6e552c15e1c944bd012f7df701ca93c823cfa866c1b50f4ecee70ae0a21
title: Allow Traffic from Search Engine and Other Verified Bots with eCDN Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_ecdn_verified_bots.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_ecdn_verified_bots.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f728f52317a3363f3108f30a3ac4698752fd12adc23c127a995723a02d85484
description: Match verified bots—search engines, AI crawlers, feed fetchers, and others—with two new fields in eCDN custom firewall and rate limiting rules.
products:
  - Cross Cloud
release: "262"
---
# Allow Traffic from Search Engine and Other Verified Bots with eCDN Rules

Match verified bots—search engines, AI crawlers, feed fetchers, and others—with two new fields in eCDN custom firewall and rate limiting rules.

**Where:** This change applies to B2C Commerce.

**How:** Use the Boolean field `cf.client.bot` to identify any verified bot, and use the string field `cf.verified_bot_category` to scope to a specific category, for example `Search Engine Crawler`, `AI Crawler`, `AI Search`, `Feed Fetcher`, or `Aggregator`. Both fields are available in the CDN Zones API and in the Business Manager expression editor. Other Cloudflare Bot Management fields, including bot score, still require the separate Cloudflare Bot Management entitlement.

#### See Also

- [_Salesforce Help_: Create a Custom Firewall Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_create_eCDN_firewall_rule.htm&type=5&language=en_US)
- [_Salesforce Help_: Create an eCDN Rate Limiting Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_eCDN_create_rate_limiting_rule.htm&type=5&language=en_US)
- [_B2C Commerce Developer Guide_: eCDN Custom Rules](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/cdn-zones-custom-rules.html)
- [_B2C Commerce Developer Guide_: eCDN Rate Limiting Rules](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/cdn-rate-limiting-rules.html)