---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f72f85b021db206a90ef31ca188e1c56a020c2c5a7f302e40b6648e55196709
title: ConnectApi.GroupbenefitsAttributeInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-groupbenefits-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-groupbenefits-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c87df61882fb8fa989f90bf392f1acdea4148e2c69d5a9d67cf0a81f83e85708
products:
  - Insurance
---

# ConnectApi.GroupbenefitsAttributeInputRepresentation

Input representation for an attribute value that overrides the value derived from the product on a group census member plan.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeCode`|String|Code of the product attribute whose value you want to override for the member plan.|Optional|68.0|
|`attributeValue`|String|Value to apply to the attribute instead of the value that's derived from the product.|Optional|68.0|

