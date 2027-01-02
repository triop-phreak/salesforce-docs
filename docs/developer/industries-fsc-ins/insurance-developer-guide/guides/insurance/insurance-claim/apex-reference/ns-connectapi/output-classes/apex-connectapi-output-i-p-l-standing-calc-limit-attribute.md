---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c21618fdce9b34c1b3de7f72c9cb2f02a847ed9c33c4cb1f4954d23d0fe3b9c7
title: ConnectApi.IPLStandingCalcLimitAttributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-i-p-l-standing-calc-limit-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-i-p-l-standing-calc-limit-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 528ede39eb2fcdf0f0147e8bc58a1311236be7749e3fa220229262760b49038a
products:
  - Insurance
---

# ConnectApi.IPLStandingCalcLimitAttributes

Invocable action output representation for limit attributes.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`applicableActions`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|List of actions that initiate the attribute processing.|65.0|
|`category`|String|Category of the limit.|65.0|
|`durationType`|String|Duration type over which the attribute consumption is actively monitored during processing.|65.0|
|`itemType`|String|Type of the item.|65.0|
|`policyLimitId`|String|ID of the insurance policy limit record.|65.0|
|`policyLimitStandingKey`|String|Unique identifier for the insurance policy limit standing.|65.0|
|`scope`|String|Scope where the limit is applied.|65.0|

