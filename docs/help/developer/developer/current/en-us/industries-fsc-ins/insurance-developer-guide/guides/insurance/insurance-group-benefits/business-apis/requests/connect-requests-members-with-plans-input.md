---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa543c84705fd30c1bd0ffde003bbf389c34e501697660254452bd4f689ecff8
title: Members With Plans Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-members-with-plans-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-members-with-plans-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c2c51ec5cc7ee91b68b6904f4fc133200e04c6579a87546a6809078173b9275
products:
  - Insurance
---

# Members With Plans Input

Input representation of a family of group census members and their plans to add or update, including optional duplicate-detection fields, a processing flow, and configuration-rule settings.

## JSON Example


```nolang
{
  "duplicateDetectionFields": [
    "FirstName", "LastName", "Email"
  ],
  "flowName": "Process Group Census Member Data",
  "shouldExecuteConfigurationRule": false,
  "members": [
    {
      "firstName": "Alex",
      "lastname": "Taylor",
      "email": "alex.taylor@example.com",
      "memberType": "Primary",
      "associationWithPrimaryMbr": "Self",
      "relationshipToPrimaryMember": "Self",
      "sourceSystemIdentifier": "WD-EMP-67890",
      "groupClassName": "Full-Time Salaried",
      "addedPlans": [
        {
          "contractGroupPlanId": "0gpxx0000000001AAA",
          "name": "Gold Tier Medical Plan",
          "attributes": [
            {
              "attributeCode": "COVERAGE_TIER",
              "attributeValue": "Family"
            }
          ]
        }
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`duplicateDetectionFields`|String[]|List of field API names that are used with the default fields to generate a unique key for identifying duplicate members. The default fields are `FirstName`, `LastName`, `AssociationWithPrimaryMbr`, `Email`, and `GroupCensusId`.|Optional|68.0|
|`flowName`|String|Name of the flow to use for processing group census member data. The default value is `Process Group Census Member Data`.|Optional|68.0|
|`members`|[Member With Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-with-plans-input.md)[]|List of group census members with their plan details to add or update.|Required|68.0|
|`shouldExecuteConfigurationRule`|Boolean|Indicates whether the flow runs the eligibility and configurator engine when validating the submitted plans (`true`) or saves the submitted plans as-is (`false`). The default value is `false`.|Optional|68.0|

