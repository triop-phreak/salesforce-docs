---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f47303f1ab258db516f10c2bbf1d9a1cca89aaf5da02f8e7b5e86408928d927
title: CalculateUnitPriceImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_calculateunitpriceimplementation_658363.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_calculateunitpriceimplementation_658363.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7134bcc48e01a31ded428f9b8bbb77a8f4986d9a567418d7bbf4c0428d47ebc3
description: The CalculateUnitPriceImplementation calculates and updates the unit price for a set of line items based on the number of contracted months, which is passed in (NumberOfContractedMonths). The unit price (UnitPrice) drives the rollup to the opportunity amount (Opportunity.Amount), which drives the forecast amount, especially for customizable forecasts.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CalculateUnitPriceImplementation

The CalculateUnitPriceImplementation calculates and updates the unit price for a set of line items based on the number of contracted months, which is passed in (NumberOfContractedMonths). The unit price (UnitPrice) drives the rollup to the opportunity amount (Opportunity.Amount), which drives the forecast amount, especially for customizable forecasts.

The calculation is `UnitPrice = OneTimeCalculatedPrice + (RecurringCalculatedPrice * NumberOfContractedMonths)`.

**Interface**

CalculateUnitPriceInterface

**Sample Code**

See CalculateUnitPriceInterface .

**Related Implementations**

DefaultCalculateUnitPriceImplementationDefaultCalculateUnitPriceImplementation