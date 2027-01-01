---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ccb1688b7cd6d3c78f284bb0d8fdff83b0bfd5a4c2932854e0dcf76623f35fe
title: DefaultEligibilityOpenImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaulteligibilityopenimplementation_659053.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaulteligibilityopenimplementation_659053.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9d9f4eadc79bd88ca28b827ad5a1960c119b39c60a6b9058e8b7eb4ece9c557
description: Provides product eligibility in a loosely typed interface.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultEligibilityOpenImplementation

Provides product eligibility in a loosely typed interface.

The DefaultEligibilityOpenImplementation implementation is nonoperative. It returns the input as output without modification.

This default implementation returns the list of price book entry values that was passed in the inputMap. Each output entry is enclosed in an ItemWrapper object using the itemWrapperList parameter outputMap. Eligibility messages are not associated with the items because eligibility rules are not evaluated.

**Interface**

ProductEligibilityOpenInterfaceProductEligibilityOpenInterface

**Sample Code**

See ProductEligibilityOpenInterfaceProductEligibilityOpenInterface.

**Related Implementations**

- AccountTypeProductEligibilityImplementationAccountTypeProductEligibilityImplementation
- DefaultProductEligibilityImplementationDefaultProductEligibilityImplementation
- EligibilityRulesFlowImplementationEligibilityRulesFlowImplementation
- FilterEligibilityImplementationFilterEligibilityImplementation