---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d7682ad3326a6f367e717cae0a6fdfd2d2fe174aaae864a25d9ec5b989f1d0a
title: Group Census Reference Mappings Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-group-census-reference-mappings-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-reference-mappings-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f94ca5e6d0b89ff1b86bbf7c05e444f69b26ff709342a71134973edef41356b
products:
  - Insurance
---

# Group Census Reference Mappings Input

Input representation of the per-entity reference values saved to group census member plan records.

## JSON Example


```nolang
{
  "memberPlanReferenceMapping": {
    "contractId": "800xx0000004C92AAE",
    "quoteId": "0Q0xx0000004CtoCAE"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`memberPlanReferenceMapping`|[Member Plan Reference Mapping Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-reference-mapping-input.md)|Reference mapping for group census member plan records. Use this mapping to associate source record references with corresponding target record references, for example from a quote to a contract or from a contract to a quote.|Optional|68.0|

