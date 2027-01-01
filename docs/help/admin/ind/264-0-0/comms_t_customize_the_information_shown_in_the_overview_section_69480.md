---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ec5d31c1c95141207da2c33f5026e1825b75d0fc05429d28a24b9566085cb71
title: Customize the Information Shown in the Overview Section (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_information_shown_in_the_overview_section_69480.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_information_shown_in_the_overview_section_69480.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b97d1e4bc3753764e652edb70e4a9f61437eb594963faac58c244e5c27948af
description: "The Overview section provides an overview of the services associated with the account. By default, this section shows four services. Services that were modified most recently are shown. Each service is shown on a separate card, which displays:"
products:
  - Communications
release: "264"
---
# Customize the Information Shown in the Overview Section (Managed Package)

The Overview section provides an overview of the services associated with the account. By default, this section shows four services. Services that were modified most recently are shown. Each service is shown on a separate card, which displays:

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- The service name.
- A descriptive name for the service, which can be edited by agents or by subscribers themselves by using the customer self service portal.
- Any other attributes configured for display. By default, the service identifier (for example, the MSISDN) is shown. For services where this attribute isn't applicable, nothing is shown.
- Options to launch quick actions to manage the asset. For services added by using Multiplay Subscription Management, the **Manage** menu allows you to launch all the applicable Multiplay Subscription Management workflows. For services added by using CPQ functionality, the **Manage** menu allows you to launch standard CPQ operations.

In this section, you can customize the number of services shown, the selection criteria for services shown, the service details shown, and the Multiplay Subscription Management workflows that can be launched from the **Manage** menu for services added by using Multiplay Subscription Management.