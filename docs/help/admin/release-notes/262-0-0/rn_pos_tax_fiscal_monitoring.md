---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c0f03478bdfcc8c6e06d71cab1fe48a12b595e0de35276923f5d701c6471365
title: Prevent Transaction Failures with Real-Time Tax and Fiscal Connector Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_tax_fiscal_monitoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_tax_fiscal_monitoring.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a20a47533ed60c64d79df5848c9a82b41697a7c698a02bacf9f0e2d84686739
description: Track tax software and fiscal middleware health in real time with automated performance monitoring. Set up custom alerts to catch latency spikes, errors, and timeouts across supported providers, enabling quick shifts to fallback processing before impacting checkout. Configuring location-specific threshold settings provides granular control over system stability and reduces manual coordination during outages.
products:
  - Cross Cloud
release: "262"
---
# Prevent Transaction Failures with Real-Time Tax and Fiscal Connector Monitoring

Track tax software and fiscal middleware health in real time with automated performance monitoring. Set up custom alerts to catch latency spikes, errors, and timeouts across supported providers, enabling quick shifts to fallback processing before impacting checkout. Configuring location-specific threshold settings provides granular control over system stability and reduces manual coordination during outages.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Store Settings | Monitoring**. Edit External System Monitoring and configure the latency thresholds for the tax and fiscal connector.

![External System Monitoring in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_12.3_pos_externalsystems.png)

#### See Also

- [_Salesforce Help:_ Configure Tax and Fiscal Service Monitoring for Point of Sale (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_configure_http_monitoring_tax_fiscal.htm&language=en_US)