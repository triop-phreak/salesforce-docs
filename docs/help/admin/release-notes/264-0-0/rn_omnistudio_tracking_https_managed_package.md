---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 494eb125beeb54d248d47298428be027353ed9e4ad0149f0da3105cafb7b9502
title: Security Updates for OmniAnalytics Tracking in Omnistudio for Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_omnistudio_tracking_https_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_tracking_https_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c5a49145d0b309fb605b1820b149c92542fd10ad5106cb056e1bd66466c985d
description: If you've configured external tracking in OmniAnalytics that sends events to third-party analytics tools, then starting in Spring '27, Omnistudio for Managed Packages supports only HTTPS script URLs for tracking by default. Make sure that you use only secure HTTPS script URLs from your third-party analytics vendor in OmniAnalytics external tracking configurations. We recommend that you apply this change in Winter '27. To apply this change in Winter '27, turn on the RuntimeEnhancedSecurity flag.
products:
  - Cross Cloud
release: "264"
---
# Security Updates for OmniAnalytics Tracking in Omnistudio for Managed Packages

If you've configured external tracking in OmniAnalytics that sends events to third-party analytics tools, then starting in Spring '27, Omnistudio for Managed Packages supports only HTTPS script URLs for tracking by default. Make sure that you use only secure HTTPS script URLs from your third-party analytics vendor in OmniAnalytics external tracking configurations. We recommend that you apply this change in Winter '27. To apply this change in Winter '27, turn on the RuntimeEnhancedSecurity flag.

**Where:** This change applies to Lightning Experience and Experience Cloud sites in Enterprise, Performance, and Unlimited editions where Omnistudio for Managed Packages is installed.

**Who:** This change affects admins and developers who use OmniAnalytics external tracking in Omnistudio for Managed Packages.

#### See Also

- [_Salesforce Help for Omnistudio for Managed Packages_: Secure Components with Strict Security Checks in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&language=en_US)