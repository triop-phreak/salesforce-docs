---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37dbc21056873573957e67cc75a0a0cb0e6c9033da1849112d47d706f4c03f46
title: FilterAvailabilityImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_filteravailabilityimplementation_660642.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_filteravailabilityimplementation_660642.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f4b0051c80f81e9c6036f9e91163cfb5de3d0da567190a03835934c453b406f
description: Runs all active availability rules for the header object type. Price book entries are passed to the availability rules that correspond to the header object—Opportunity, Order, or Quote. The availability rules determine whether products are available to the user. For more information about availability rules, see Availability and Eligibility RulesAvailability and Eligibility Rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# FilterAvailabilityImplementation

Runs all active availability rules for the header object type. Price book entries are passed to the availability rules that correspond to the header object—Opportunity, Order, or Quote. The availability rules determine whether products are available to the user. For more information about availability rules, see Availability and Eligibility RulesAvailability and Eligibility Rules.

**Interface**

ProductAvailabilityInterfaceProductAvailabilityInterface

**Sample Code**

See ProductAvailabilityInterfaceProductAvailabilityInterface.

**Related Implementations**

- AvailabilityFlowOpenImplementationAvailabilityFlowOpenImplementation
- AvailabilityRulesFlowImplementationAvailabilityRulesFlowImplementation
- DefaultAvailabilityOpenImplementationDefaultAvailabilityOpenImplementation
- DefaultProductAvailabilityImplementationDefaultProductAvailabilityImplementation
- LocaleProductAvailabilityLocaleProductAvailability