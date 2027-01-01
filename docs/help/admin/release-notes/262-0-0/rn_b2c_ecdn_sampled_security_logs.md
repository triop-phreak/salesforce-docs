---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 263871ac0c8b0338c161d142da96963ff1fd62c3a725e8dfe10a60528c0626a2
title: Inspect Individual Firewall Events with Sampled Security Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_ecdn_sampled_security_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_ecdn_sampled_security_logs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10e77ce24615dd9b582788a7a49c14e022c448ad7923ffefe24066143b2f4194
description: Investigate firewall activity at the per-request level directly from the Analytics tab on the Configure Zones page. Switch to Security mode to view up to 15 sampled firewall events from a selected time range, with detail including action, country, IP, service, WAF Attack Score, SQLi/XSS/RCE scores, Ray ID, User Agent, ASN, HTTP method, query string, host, and matched rule.
products:
  - Cross Cloud
release: "262"
---
# Inspect Individual Firewall Events with Sampled Security Logs

Investigate firewall activity at the per-request level directly from the Analytics tab on the Configure Zones page. Switch to Security mode to view up to 15 sampled firewall events from a selected time range, with detail including action, country, IP, service, WAF Attack Score, SQLi/XSS/RCE scores, Ray ID, User Agent, ASN, HTTP method, query string, host, and matched rule.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, go to **Administration** | **Sites** | **Embedded CDN Settings**, and then select **Configure Zone**. Select the **Analytics** tab and switch to **Security** mode to access the Sampled Logs panel.

![Sampled Security Logs panel in the Analytics tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_b2c_sampled_logs.png)

#### See Also

- [_Salesforce Help_: Analyze HTTP and Security Traffic for an eCDN Zone (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=cc.b2c_analyze_eCDN_traffic.htm&language=en_US)