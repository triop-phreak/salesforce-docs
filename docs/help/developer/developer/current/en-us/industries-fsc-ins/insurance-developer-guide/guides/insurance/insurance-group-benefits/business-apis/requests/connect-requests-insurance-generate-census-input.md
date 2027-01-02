---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 874cb6e3e794bac8517fac7fb5550341f3d70094f9faf1c6918ffbc07247e6bf
title: Insurance Generate Census Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-generate-census-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-generate-census-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0698355b16340461611d13698c03ebe54bf6d366c2a98106746aa6810ae9a0f7
products:
  - Insurance
---

# Insurance Generate Census Input

Input representation of the details to generate a group census from the policies on an existing group benefits contract.

## JSON Example


```nolang
{
  "shouldGenerateCSV": true,
  "shouldIncludeMemberPlans": true,
  "filter": {
    "contractGroupPlanIds": {
      "values": [
        "0rgVW00000001tlYAA"
      ]
    },
    "objectName": "Contact",
    "recordIds": {
      "values": [
        "003VW00000BcBIfYAN"
      ]
    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`censusName`|String|Name of the group census to create.|Optional|68.0|
|`censusType`|String|Type of group census to generate, such as Enrollment or Quote.|Required|68.0|
|`filter`|[Insurance Census Filter Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-census-filter-input.md)|Filter criteria that indicate which policy records to include when generating the group census. You can filter by root contract group plan IDs, Person Accounts, and Contacts.|Optional|68.0|
|`policyEffectiveDate`|String|Date used to determine the policy version for generating the group census, in YYYY-MM-DD format. The specified date must fall between the policy version's `effectiveFromDate` and `effectiveToDate`.|Optional|68.0|
|`requestId`|String|ID of the asynchronous request from a previous run.|Required when you regenerate a group census that failed in the previous run.|68.0|
|`shouldGenerateCSV`|Boolean|Indicates whether to create a CSV file with all the census details (`true`) or not (`false`).|Optional|68.0|
|`shouldIncludeMemberPlans`|Boolean|Indicates whether to include insurance plan details for each member in the generated group census (`true`) or not (`false`).|Optional|68.0|

