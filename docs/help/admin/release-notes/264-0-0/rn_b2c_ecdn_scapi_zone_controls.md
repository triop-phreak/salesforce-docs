---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56e49bf6a10a250d3de3e519831ee7ffb49b4bd0020445b305eadaf40b036736
title: Manage eCDN Security and Analytics for Your SCAPI Zone in Business Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_ecdn_scapi_zone_controls.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_ecdn_scapi_zone_controls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d24c29b05ca039f27e6e64900b0f3908eefb5a3bd3320c93e93c9e67759bd30
description: Configure security controls, including custom rules, rate limits, IP access lists, and cache purges, and view traffic analytics for your SCAPI zone directly in Business Manager or through the CDN Zones API. Previously, SCAPI zones were entirely Salesforce-managed, so every WAF rule or IP block required a support case. Now you can respond to abusive traffic, such as credential stuffing against your login endpoints, in real time, while platform guardrails reject any configuration that would break SCAPI routing or your ecommerce traffic.
products:
  - Cross Cloud
release: "264"
---
# Manage eCDN Security and Analytics for Your SCAPI Zone in Business Manager

Configure security controls, including custom rules, rate limits, IP access lists, and cache purges, and view traffic analytics for your SCAPI zone directly in Business Manager or through the CDN Zones API. Previously, SCAPI zones were entirely Salesforce-managed, so every WAF rule or IP block required a support case. Now you can respond to abusive traffic, such as credential stuffing against your login endpoints, in real time, while platform guardrails reject any configuration that would break SCAPI routing or your ecommerce traffic.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, select **Administration** | **Sites** | **Embedded CDN Settings**. In your SCAPI zone’s dropdown, select **Configure Zone**. Because a SCAPI zone is shared across your Development, Staging, and Production environments, scope each rule by org ID to avoid affecting other environments.

#### See Also

- [_Salesforce Help_: SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&language=en_US)
- [_Salesforce Help_: Configure the Embedded CDN](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_the_embedded_cdn.htm&language=en_US)
- [_B2C Commerce Solutions Developer Guide_: Bot Management](https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/bot-management.html)
- [_B2C Commerce API Developer Guide_: Secure Your Site](https://developer.salesforce.com/docs/commerce/commerce-api/guide/security.html)