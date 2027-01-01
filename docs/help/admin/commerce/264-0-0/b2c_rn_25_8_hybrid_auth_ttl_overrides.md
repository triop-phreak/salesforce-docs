---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 512a31957f3c756e09d53bc63b9d4b5134a9fa269910bfe16f7269efe65908b0
title: Use Refresh Token Cookie TTL Overrides with Hybrid Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_8_hybrid_auth_ttl_overrides.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_8_hybrid_auth_ttl_overrides.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c52260287401f76b668f671dc28ae4056778bcdaadb1a6f9b9efd76cddeaf195
description: Hybrid Auth now supports the ability to override refresh token cookie time to live (TTL), allowing you to control when a persistent session expires. You can configure different TTL overrides for guest shoppers and registered shoppers. When you use this feature, also apply the same refresh token cookie TTL override setting for PWA Kit.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use Refresh Token Cookie TTL Overrides with Hybrid Authentication

Hybrid Auth now supports the ability to override refresh token cookie time to live (TTL), allowing you to control when a persistent session expires. You can configure different TTL overrides for guest shoppers and registered shoppers. When you use this feature, also apply the same refresh token cookie TTL override setting for PWA Kit.

**Where:** This change applies to SLAS refresh tokens for Hybrid Auth only.

#### See Also

- [B2C Commerce API Release Notes](https://developer.salesforce.com/docs/commerce/commerce-api/references/about-commerce-api/about.html)
- [Hybrid Authentication](https://developer.salesforce.com/docs/commerce/commerce-api/guide/hybrid-authentication.html)