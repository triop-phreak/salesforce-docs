---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60e3974f96ff34c5200866e905d36e47e39463e055bbbc19581cce6684022ad7
title: Manage eCDN Settings from a Single Configure Zones Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_ecdn_configure_zone.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_ecdn_configure_zone.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc2785c1cfa9251c7ab27d7f6424234979c29ca00487e4f0c606ce9a304c7509
description: A new Configure Zones page in Business Manager consolidates all eCDN controls into a single, tabbed interface. Manage TLS certificates, WAF rules, performance optimizations, custom error pages, logs, and analytics from one location. Existing Trusted IP configurations are automatically migrated to the new WAF-backed architecture with no manual action required.
products:
  - Cross Cloud
release: "262"
---
# Manage eCDN Settings from a Single Configure Zones Page

A new Configure Zones page in Business Manager consolidates all eCDN controls into a single, tabbed interface. Manage TLS certificates, WAF rules, performance optimizations, custom error pages, logs, and analytics from one location. Existing Trusted IP configurations are automatically migrated to the new WAF-backed architecture with no manual action required.

**Where:** This change applies to B2C Commerce.

**When:** Rollout is phased by realm, starting June 9 and completing by July 28. Your Salesforce account team has per-realm dates. If the new tabs aren't visible after the scheduled migration date, then contact Support.

**How:** In Business Manager, go to **Administration** | **Sites** | **Embedded CDN Settings**, and then select **Configure Zone**. Tabs include Crypto, Security Rules, Speed, Customization, Logs, and Analytics.

![Configure Zones page in Business Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/b2c_rn_ecdn_configure_zones_page.png)

#### See Also

- [_Salesforce Help_: Configure the Embedded CDN (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_the_embedded_cdn.htm&language=en_US)
- [_Salesforce Release Notes_: Manage eCDN Trusted IP Addresses in Web Application Firewall (WAF) Custom Rules After Migration](https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_trusted_ip_migration.htm&release=262&type=5&language=en_US)