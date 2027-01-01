---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e6cd37912154e41ae02c73f03d7a6c3623eca8eb30ffc89da8b01e26f7d1167
title: Migrate Your Zones to eCDN with WAFv2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_ecdn_upgraded_with_wafv2.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_ecdn_upgraded_with_wafv2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e73b8303ac3ce2182fc3aa63ab8db91427c3223ff9524e4dd796833f1777dff
description: Salesforce B2C Commerce now uses eCDN with WAFv2. WAFv2 brings advanced security features to safeguard all your zones, both existing and new. You can migrate your existing customer zones from WAFv1 to WAFv2 as a self-service option. You can configure eCDN WAFv2 settings directly through the Business Manager UI or CDN Zones API for new zones. In addition, eCDN with WAFv2 integrates ruleset enhancements that improve firewall security and reduce false positives, improving threat detection accuracy and minimizing disruptions to normal operations.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Migrate Your Zones to eCDN with WAFv2

Salesforce B2C Commerce now uses eCDN with WAFv2. WAFv2 brings advanced security features to safeguard all your zones, both existing and new. You can migrate your existing customer zones from WAFv1 to WAFv2 as a self-service option. You can configure eCDN WAFv2 settings directly through the Business Manager UI or CDN Zones API for new zones. In addition, eCDN with WAFv2 integrates ruleset enhancements that improve firewall security and reduce false positives, improving threat detection accuracy and minimizing disruptions to normal operations.

**When:** All zones must be migrated from WAFv1 to WAFv2 by June 15, 2025.

**Why:** WAFv2 includes these ruleset enhancements.

- OWASP ruleset: The Salesforce eCDN OWASP Core Ruleset is our implementation of the OWASP ModSecurity Core Rule Set (CRS). It’s updated regularly based on the latest version from the official OWASP code repository.
- eCDN managed rules: The Salesforce security team continually updates the ruleset to address new vulnerabilities and reduce false positives.
- eCDN exposed credentials check: Helps to identify stolen credentials by performing a lookup against a public database of compromised credentials.

**How:** To migrate your existing zones to WAFv2, on the Business Manager WAF tab, go to the Business Manager UI and WAFv1 zones section. Click **Start WAFv2 Migration**, and follow the prompts.

#### See Also

- [Upgrade to eCDN with WAFv2 for Enhanced Security](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_2_upgrade_ecdn_with_wafv2.htm&type=5&language=en_US)