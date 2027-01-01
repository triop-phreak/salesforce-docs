---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7efe6e767d29ae8b28f5f35677f2ddbb6d7241b21ba8c0ea9b8c54ab75cf297
title: DefaultTimePolicyImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaulttimepolicyimplementation_660368.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaulttimepolicyimplementation_660368.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ded952317592af31504180f283bda751d36c8776551f4cef3c2ce19b4fca23ad
description: Calculate start and end dates for certain records based on the context and input. For example, when adding a promotion to an order, this implementation calculates and sets the start date and end date for all order applied promotion and order pricing adjustment records according to the Time Policy and Time Plan that were set on the promotion.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultTimePolicyImplementation

Calculate start and end dates for certain records based on the context and input. For example, when adding a promotion to an order, this implementation calculates and sets the start date and end date for all order applied promotion and order pricing adjustment records according to the Time Policy and Time Plan that were set on the promotion.

If the time policy is set to start at the purchase date and end at the end of plan duration, the implementation sets the applied promotion start date to be the purchase date, and the end date to the purchase date plus time plan duration.

You may want to extend the functionality to support other start and end policies or other units of measure for time plans.

**Interface**

TimePolicyInterfaceTimePolicyInterface

**Sample Code**

See TimePolicyInterfaceTimePolicyInterface.

**Related Implementations**

None