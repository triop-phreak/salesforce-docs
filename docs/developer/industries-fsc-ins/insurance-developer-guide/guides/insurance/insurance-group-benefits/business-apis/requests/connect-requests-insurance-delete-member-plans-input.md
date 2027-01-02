---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72e544de27922849bd9c60b29741baad9c6dbf4e0c7228ece6fdb0b237dcd352
title: Delete Member Plans Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-delete-member-plans-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-delete-member-plans-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b23ec46638e47eb2f14c226aa66fb157f2dc7b44ebd9c6dcabdfb01e14eb0835
products:
  - Insurance
---

# Delete Member Plans Input

Input representation for deleting the insurance plans for a census member.

## JSON Example


```nolang
{
  "plans": {
    "values": [
      "0rgSG0000000eALYAY",
      "0rgSG0000000e8jYAA"
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`plans`|String[]|List of group census member plan IDs to delete.<br/>If you specify the root plan ID, all the associated details will be deleted.|Required|65.0|

