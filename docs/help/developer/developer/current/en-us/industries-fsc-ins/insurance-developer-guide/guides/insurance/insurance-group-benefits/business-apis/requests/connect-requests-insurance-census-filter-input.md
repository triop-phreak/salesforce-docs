---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad07655bcd65d828f30c7377b0f1e7c533b03bf6705d22eb395d0fe1e36c3372
title: Insurance Census Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-census-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-census-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0ec925f308cf43c4ef6a590a14ce12d516deec0c911c8f8327d9c361baf81ee
products:
  - Insurance
---

# Insurance Census Filter Input

Input representation of the filter criteria that select which policy records to include when generating a group census from a contract.

## JSON Example


```nolang
{
  "contractGroupPlanIds": [
    "0gpxx0000000001AAA"
  ],
  "objectName": "Contact",
  "recordIds": [
    "003xx000004WhKhAAK"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contractGroupPlanIds`|String[]|IDs of the root contract group plans to include when generating the group census.|Optional|68.0|
|`objectName`|String|API name of the object that the specified member record IDs belong to, such as `Contact` or `PersonAccount`.|Optional|68.0|
|`recordIds`|String[]|IDs of the specific records to include when generating the group census. Valid values are contact IDs and person account IDs. The IDs must belong to the object specified in `objectName`.|Optional|68.0|

