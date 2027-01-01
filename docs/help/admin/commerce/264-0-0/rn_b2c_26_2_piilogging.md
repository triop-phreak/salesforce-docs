---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 617606aa4f48ba7def178e80fd1650fb3ce09622f27bd900dfd18c6f941242ab
title: Monitor Suspicious Access to Sensitive Shopper Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_26_2_piilogging.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_26_2_piilogging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 775bad32cc61c621e00c28bd193406f99465cf3ef482ca4172c4824f47aea073
description: Security logs now capture the source IP address that accesses sensitive shopper data in Business Manager. Use these enhanced logs to investigate suspicious activity and validate authorized access to sensitive customer and order details.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Monitor Suspicious Access to Sensitive Shopper Data

Security logs now capture the source IP address that accesses sensitive shopper data in Business Manager. Use these enhanced logs to investigate suspicious activity and validate authorized access to sensitive customer and order details.

**Where:** This change applies to B2C Commerce.

**How:** To activate enhanced Personally Identifiable Information (PII) logging, in Business Manager, click App Launcher, and then select **Administration** | **Global Preferences** | **Feature Switches**. Turn on **Enables Security Log on User Access to Customer PII Business Manager Screens**.