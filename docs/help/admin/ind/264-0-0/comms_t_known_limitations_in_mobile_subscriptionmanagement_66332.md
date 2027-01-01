---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26e0d3f9e53cd2fd137e8827b675336fd5100abeae119371ed4a24087a7b1729
title: Known Limitations in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_known_limitations_in_mobile_subscriptionmanagement_66332.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_known_limitations_in_mobile_subscriptionmanagement_66332.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 382b03b234db69f27f688eddeb16f6167369514e9b8498a94e0a14837fdedd10
description: Here are the current limitations of Multiplay Subscription Management.
products:
  - Communications
release: "264"
---
# Known Limitations in Multiplay Subscription Management (Managed Package)

Here are the current limitations of Multiplay Subscription Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- Person Accounts aren't supported in Multiplay Subscription Management.
- UoW for number change request and SIM replacement in-life flows is not supported.
- 'AssetReferenceId' is not supported.
- V2 attribute model is not supported.
- In the guided selling flow, if you add too many products or large sized products to the cart, then the Review Order and Order Summary pages may not load. This occurs due to the JSON limit exceeding for the Integration Procedure (SFI-GetOrderProducts) being used. To overcome this issue, instead of using the Integration Procedure to call the CPQ API (CPQAppHandler.getCartsItems), call the API directly from the OmniScript.