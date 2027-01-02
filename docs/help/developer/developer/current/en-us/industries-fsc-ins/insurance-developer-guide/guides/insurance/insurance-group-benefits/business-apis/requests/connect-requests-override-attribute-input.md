---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 904d3cab5e932778b9eac1294ea720f050e717d98cfccfa248fef09264fa756b
title: Override Attribute Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-override-attribute-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-override-attribute-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 194c27a3253f5bc523f00ed134e4a446bfe65f2854794a4d5844868f85e4131e
products:
  - Insurance
---

# Override Attribute Input

Input representation of an attribute value to apply when you override a plan or coverage for a group census member.

## JSON Example


```nolang
{
  "attributeId": "a0Axx0000004C92EAA",
  "attributeValue": "1500",
  "picklistAttributeValueId": "a0Bxx0000004C92EAA"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributeId`|String|ID of the attribute definition to override.|Optional|68.0|
|`attributeValue`|String|Value for the attribute to override.|Optional|68.0|
|`picklistAttributeValueId`|String|ID of the picklist value to apply when the attribute is a picklist.|Optional|68.0|

