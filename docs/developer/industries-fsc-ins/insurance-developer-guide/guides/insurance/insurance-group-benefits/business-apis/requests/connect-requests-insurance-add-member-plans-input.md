---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69cadb234d14dfab5dda19094dc134f5812ca47323f6f24de94b4a4f0756451b
title: Insurance Add Member Plans Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-add-member-plans-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-add-member-plans-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e493c3215b854b95bc8c134e6e16485b725e145598a2c46f064f2a758e8707e
products:
  - Insurance
---

# Insurance Add Member Plans Input

Input representation for adding plans to a census member. Use `contractGroupPlanId` to add standard plans defined in the group's contract, with the option to include attributes for granular overrides. Alternatively, use `productCode` and `contractGroupPlanId` to add off-contract coverages. When adding off-contract coverages, you can use the attributes parameter to define specific coverage details. `productCode` and `contractGroupPlanId` are mutually exclusive. You must provide one or the other based on whether the coverage is standard or off-contract.

## JSON Example


```nolang
{
  "groupCensusMemberPlans": {
    "values": [
      {
        "contractGroupPlanId": "0rgSG0000000e8jYAA"
      },
      {
        "contractGroupPlanId": "0rgSG0000000eALYAY"
      }
    ]
  }
}
```

This is a sample example to add off-contract coverages.


```nolang
{
  "groupCensusMemberPlans": {
    "values": [
      {
        "contractGroupPlanId": "0rgSG0000000e8jYAA"
      },
      {
        "productCode": "01tSG0000000abcDEF",
        "rootProductCode": "0rgSG0000000e8jYAA"
      }
    ]
  }
}
```

This is a sample example to add off-contract coverages with the attribute-level changes.


```nolang
{
  "groupCensusMemberPlans": {
    "values": [
      {
        "contractGroupPlanId": "0rgSG0000000e8jYAA",
        "attributes": {
          "values": [
            {
              "attributeCode": "code",
              "attributeValue": "25"   
            }
          ]
        }
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`groupCensusMemberPlans`|[Group Census Member Plan Input[]](connect-requests-group-census-member-plan-input.md)|List of plans to add to the member.|Required|65.0|

