---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfc8752bb9c96c1a97e181424752bf08ab9b4d83359848bb0c71d53ce07c73d6
title: DefaultAvailabilityOpenImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultavailabilityopenimplementation_658851.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultavailabilityopenimplementation_658851.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4280998478f02f9b6848be8f3fcb032a2e3fdfa3d735e024ee45b18748f0e91d
description: The DefaultAvailabilityOpenImplementation provides availability in a loosely typed interface. The DefaultAvailabilityOpenImplementation is nonoperative; it returns the input as output without modification. This default implementation returns the list of Price Book Entry values that was passed in the inputMap. Each output entry is enclosed in an ItemWrapper object using the itemWrapperList parameter outputMap. Availability messages are not associated with the items because availability rulesAvailability and Eligibility Rules are not evaluated.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultAvailabilityOpenImplementation

The DefaultAvailabilityOpenImplementation provides availability in a loosely typed interface. The DefaultAvailabilityOpenImplementation is nonoperative; it returns the input as output without modification. This default implementation returns the list of Price Book Entry values that was passed in the inputMap. Each output entry is enclosed in an ItemWrapper object using the itemWrapperList parameter outputMap. Availability messages are not associated with the items because availability rulesAvailability and Eligibility Rules are not evaluated.

If the CPQ configuration setup custom setting includeineligible is defined and set to true, the DefaultAvailabilityOpenImplementation is executed until another implementation is activated to replace it.

**Interface**

ProductAvailabilityOpenInterfaceProductAvailabilityOpenInterface

**Sample Code**

See ProductAvailabilityOpenInterfaceProductAvailabilityOpenInterface.

**Related Implementations**

- AvailabilityFlowOpenImplementationAvailabilityFlowOpenImplementation
- AvailabilityRulesFlowImplementationAvailabilityRulesFlowImplementation
- DefaultAvailabilityOpenImplementationDefaultAvailabilityOpenImplementation
- DefaultProductAvailabilityImplementationDefaultProductAvailabilityImplementation
- FilterAvailabilityImplementationFilterAvailabilityImplementation
- LocaleProductAvailabilityLocaleProductAvailability