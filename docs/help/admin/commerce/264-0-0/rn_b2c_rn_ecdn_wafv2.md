---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd6a0fd1b402e53286d93be3e555734b3d5fbedf51f80c7bc61f68bb8f860e49
title: Upgrade Your Security Posture with eCDN WAFv2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_ecdn_wafv2.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_ecdn_wafv2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bf554922ee30c177a7b0a01f65a57b362395fb37ed7e56e095e00f41944f1c2
description: B2C Commerce announces the upgraded version of our eCDN, now featuring WAFv2, bringing a host of advanced security features to safeguard your online presence.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Upgrade Your Security Posture with eCDN WAFv2

B2C Commerce announces the upgraded version of our eCDN, now featuring WAFv2, bringing a host of advanced security features to safeguard your online presence.

**When:** With the B2C Commerce 24.5 release, the WAFv2 features are available exclusively for net new zones. For existing customer zones using WAFv1, a self-service migration option to WAFv2 is scheduled for release during the second half of 2024.

Here’s what you can expect with eCDN WAFv2:

- **Open Web Application Security Project (OWASP) Ruleset Integration:** The eCDN OWASP Core Ruleset integrates the latest OWASP ModSecurity Core Rule Set (CRS). Your CDN provider routinely monitors for updates from OWASP based on the latest version available from the official code repository.
- **eCDN Managed Rules:** Provide fast and effective protection for all your applications. The rule set is frequently updated to address emerging vulnerabilities and reduce false positives.
- **eCDN Exposed Credentials Check:** A managed ruleset of pre-configured rules for well-known CMS applications. The ruleset conducts a check against a public database of stolen credentials.
- **Configurability via Business Manager UI and CDN Zones API:** With this update, configuring the eCDN WAFv2 settings is now accessible through the Business Manager UI and for new zones, through the CDN Zones API.
- **Reduced False Positive Detections:** The upgraded WAFv2 includes updated managed rulesets that reduce false positives. The rulesets enhance threat detection accuracy while minimizing disruptions to your normal operations.

#### See Also

- [eCDN Web Application Firewall](https://help.salesforce.com/s/articleView?id=cc.b2c_waf_application.htm&language=en_US)