---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3de755db5b5dce28a15d5c56fdd22f778c7b2bf0e3c3b8177460f215852f32f
title: Limitations for Optimization Hub
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_hub_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_hub_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06a8038aa689fe1f457c808961eae285e6415c3ecfe9e417bf40b8f08b24fb0a
description: All Enhanced Scheduling and Optimization limitations apply to Optimization Hub.
products:
  - Field Service
release: "264"
---
# Limitations for Optimization Hub

All Enhanced Scheduling and Optimization limitations apply to Optimization Hub.

- You can use Optimization Hub regardless of the territory match criteria. However, the derived key performance indicators are calculated only for service resources who are primary or relocation members of the appointment’s service territory.
- Optimization Hub is available only for global and in-day optimization requests.
- If the service resource has multiple service territory memberships, Optimization Hub calculates KPIs by using the service resource's primary service territory to prevent counting service territories twice.

#### See Also

- [Get Ready for Field Service Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_customization.htm&type=5&language=en_US)
- [Enable Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_setup_enable.htm&type=5&language=en_US)
- [Limits and Limitations for Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_available_limits.htm&type=5&language=en_US)
- [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5&language=en_US)