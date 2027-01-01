---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed2cd143ad867eb024f1516cdf5265d65a375ce7f4ece9c446da6db9a6a48d6f
title: Enhance Productivity with the Cache First Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_cache_first.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_cache_first.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18091b03f46a86402cb05759932858c5b0746ec0065fea518ea7a51cc86aaee0
description: The Cache First policy in the Field Service mobile app improves data load speed and performance for record details screens and related lists. This update replaces the previous online preferred policy, making the app faster and more accurate if you’re using Lightning Data Service.
products:
  - Field Service
release: "264"
---
# Enhance Productivity with the Cache First Policy

The Cache First policy in the Field Service mobile app improves data load speed and performance for record details screens and related lists. This update replaces the previous online preferred policy, making the app faster and more accurate if you’re using Lightning Data Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)

Important Cache First is a gated, opt-in feature. Contact [Salesforce Customer Support](https://help.salesforce.com/s/articleView?id=000384365&type=1&language=en_US) to enable this feature.

## Key Benefits of Cache First

Check out some of the key benefits of Cache First.

- Enhanced Performance in Low Connectivity: Ensures smooth and fast app performance, even in areas with poor network connectivity.
- Faster Navigation: Loads data from the cache first, allowing users to quickly access the Work Order Overview without waiting for network calls.
- Improves mobile app performance on native record details and related lists screens.
- Seamless Updates: Simultaneously fetches fresh data in the background and updates the view if new information is available.

## Considerations and Limitations

- Cache First only works after priming is complete and for data queries from cache data.
- If the user hasn’t run priming in the last 7 days, this feature will be disabled until priming is complete.
- Cache First works for record detail screens and related lists, but doesn’t work for the schedule lists, LWCs, flows, or quick actions.

For more information or assistance, join the Field Service Mobile Trailblazer community.