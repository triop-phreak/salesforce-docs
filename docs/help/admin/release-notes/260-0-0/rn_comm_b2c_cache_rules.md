---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ca9d529234d6def0d01f3464ccc5608c534e14dfbb4485b8b5c2ee04650a79a
title: Control Content Eligibility with eCDN Cache Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_comm_b2c_cache_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_b2c_cache_rules.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 986c8bd7978d93dded82b7beb77355e24cbf6708bb0a90fab33e697b6d0f265b
description: Customize caching eligibility for your content beyond default file extensions by using eCDN cache rules. Cache rules allow resources like HTML, JSON, and XML to become eligible for caching based on specific request attributes. By defining rules for URI paths, cookies, and headers, you improve cache hit ratios and enable advanced cache purging capabilities.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Control Content Eligibility with eCDN Cache Rules

Customize caching eligibility for your content beyond default file extensions by using eCDN cache rules. Cache rules allow resources like HTML, JSON, and XML to become eligible for caching based on specific request attributes. By defining rules for URI paths, cookies, and headers, you improve cache hit ratios and enable advanced cache purging capabilities.

**Where:** This change applies to B2C Commerce.

**How:** Define cache rules by using the CDN Zones API to match specific GET requests based on host names, paths, or HTTP headers. Ensure your origin server sends appropriate Cache-Control headers, such as public with a max-age greater than zero, as these rules make content eligible for caching but don’t override origin headers.

#### See Also

- [_Salesforce Developers_: eCDN Cache Rules](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-cache-rules.html)