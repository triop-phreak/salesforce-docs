---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e76f1a29bcee06950cacb832aff52f26fdbaee4a14ee330b61d4852626baa74
title: Attribute Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-attribute-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-attribute-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c48567038387203e89865a8a6959397cde8c57ca3af23ebbdb3a7da5595f0625
products:
  - Insurance
---

# Attribute Input

Input representation of an overridden attribute value on a group census member plan.

## JSON Example


```nolang
{
  "attributes": {
    "values": [
      {
        "attributeCode": "Deductible",
        "attributeValue": "0"
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributeCode`|String|Product attribute code that identifies the attribute to override with a new value.|Required if you want to add attributes to a standard or off-contract coverage|68.0|
|`attributeValue`|String|Attribute value to be applied to the attribute code.|Required if `attributeCode` is specified|68.0|

