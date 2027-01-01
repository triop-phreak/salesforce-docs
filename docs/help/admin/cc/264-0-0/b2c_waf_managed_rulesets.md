---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0fe8f18a67d78d441638b4729530684c4c5f5e749e114e3f15d1d009bf0600a
title: eCDN WAF Managed Rulesets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_waf_managed_rulesets.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_waf_managed_rulesets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3da114d58ea970d952992650e6cc5a0c0b04398c54cbd83fe6f2dee9903e8b36
description: "The embedded CDN (eCDN) web application firewall (WAF) protects your B2C Commerce storefront through two managed rulesets: the eCDN WAFv2 Managed Ruleset and the OWASP WAFv2 Managed Ruleset. You enable and tune each ruleset per zone."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# eCDN WAF Managed Rulesets

The embedded CDN (eCDN) web application firewall (WAF) protects your B2C Commerce storefront through two managed rulesets: the eCDN WAFv2 Managed Ruleset and the OWASP WAFv2 Managed Ruleset. You enable and tune each ruleset per zone.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The eCDN security team (or, for OWASP, the upstream project) updates the rules to cover new vulnerabilities and reduce false positives. You can turn each ruleset on or off and set the action it takes, but you can't customize individual rules within a ruleset. To enable and configure these rulesets for a zone, see [Configure WAF Settings for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_waf_settings.htm&release=264.0.0&type=5 "Configure web application firewall (WAF) managed rulesets for an eCDN zone for B2C Commerce by using the Security Rules tab in Configure Zones in Business Manager.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Exposed Credentials Check is deprecated and was removed from Embedded CDN Settings in B2C Commerce 26.10. Leaked Credentials Detection is a separate capability, and Exposed Credentials Check doesn't work with Leaked Credentials Detection. To act on leaked credentials, create a custom firewall rule or a rate-limiting rule that uses the Leaked Credentials Detection fields. See [Create a Custom Firewall Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_create_eCDN_firewall_rule.htm&release=264.0.0&type=5 "Configure a custom firewall rule to control incoming traffic to your B2C Commerce storefront based on specified request parameters.") and [Create a Rate Limiting Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_eCDN_create_rate_limiting_rule.htm&release=264.0.0&type=5 "Configure a rate limiting rule to specify rate limits for requests that match a particular expression and then perform an action when requests reach those rate limits. Rate limiting rules improve B2C Commerce storefront availability, target specific traffic patterns and combat threats, such as bots.").

Each ruleset takes an action when a request matches. For the eCDN WAFv2 Managed Ruleset, setting the action overrides the default action defined for each rule. To restore per-rule defaults, set the ruleset action back to **Default**. The OWASP WAFv2 Managed Ruleset uses the same actions except **Default**. The available actions are:

- **Default** (recommended) — use the action defined for each rule.
- **Managed Challenge**
- **Block**
- **JS Challenge**
- **Log**
- **Legacy Captcha**

![WAF Rules on a B2C Commerce 26.10 instance showing the WAFv2 eCDN Managed Ruleset and the WAFv2 OWASP Managed Ruleset, including Anomaly Score Threshold and Paranoia Level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_waf_rules.png)

## eCDN WAFv2 Managed Ruleset

The eCDN WAFv2 Managed Ruleset is the current-generation ruleset the eCDN security team maintains for broad web application protection across your B2C Commerce applications. The eCDN WAFv2 Managed Ruleset is enabled by default and updated frequently to cover new vulnerabilities and reduce false positives.

Select the action to perform. The **Default** option is recommended.

![WAFv2 eCDN Managed Ruleset action list showing Default, Block, Log, Managed Challenge, JS Challenge, and Legacy Captcha](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_waf_ecdn_action.png)

## OWASP WAFv2 Managed Ruleset

The OWASP WAFv2 Managed Ruleset for the B2C Commerce eCDN mirrors the OWASP ModSecurity Core Rule Set (CRS) and is kept aligned with the latest upstream version. The OWASP WAFv2 Managed Ruleset is enabled by default. Rather than acting on a single rule, the ruleset assigns each incoming request a threat score. Each rule a request triggers adds to the score, and WAF performs the configured action when the cumulative score exceeds the threshold. Some rules affect the score more than others.

Configure these settings:

- **Paranoia Level** — PL1 (default), PL2, PL3, or PL4. Each rule is assigned a paranoia level; setting a level enables all rules up to and including the level you set. Higher levels add stricter protection but can block more legitimate traffic (false positives).
- **Anomaly Score Threshold** — the score at which the ruleset acts:
    - Low (60 and higher)
    - Medium (40 and higher — default)
    - High (25 and higher)A higher threshold value (High) makes the ruleset act on more requests; a lower threshold value (Low) requires more matching rules before it acts.
- **Action** — the action WAF performs when the threat score exceeds the threshold. See [Ruleset actions](https://help.salesforce.com/s/articleView?id=cc.b2c_waf_managed_rulesets.htm&release=264.0.0&type=5).

![WAFv2 OWASP Managed Ruleset with Paranoia Level open to PL1, PL2, PL3, and PL4. Action is Block, and Anomaly Score Threshold is Medium, 40 and higher.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_waf_owasp_paranoia.png)