---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfb4ab89705eaa2569167b6c455baba6020abe084546c4b123fe3714c7131cc2
title: Insurance Generate Refresh Census Members Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-generate-refresh-census-members-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-generate-refresh-census-members-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 069bee0fbd7f99b13372b83d47aaf79db91ae3d77a22da288ed57f914275f7d7
products:
  - Insurance
---

# Insurance Generate Refresh Census Members Input

Input representation of the details to generate or update group census members from policy information on an existing group benefits contract.

## JSON Example


```nolang
{
  "censusName": "Acme Enrollment Census 2026",
  "censusType": "Enrollment",
  "groupCensusId": "0rfxx0000004C92AAA",
  "policyEffectiveDate": "2026-01-01",
  "shouldGenerateCsv": true,
  "shouldIncludeMemberPlans": true,
  "personAccountIds": [
    "001xx000003DGb2AAG"
  ],
  "contactIds": [
    "003xx000004WhKhAAK"
  ],
  "policyIds": [
    "0YTxx0000004C92GAE"
  ],
  "additionalFields": {
    "members": [
      {
        "memberId": "0YLxx0000004C92EAG",
        "fields": [
          {
            "key": "Status__c",
            "value": "Active"
          }
        ]
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|[Insurance Generate Refresh Census Members Additional Fields Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-generate-refresh-census-members-additional-fields.md)|Additional field values to apply to each group census member during the upsert operation. Use this parameter to set nonstandard fields, such as extended or custom fields.|Optional|68.0|
|`censusName`|String|Name for the group census record.|Optional|68.0|
|`censusType`|String|Type of census, for example Enrollment or Quote.|Optional|68.0|
|`contactIds`|String[]|Contact IDs used to extract member information. If you specify contact IDs, you must also specify a policy ID to correctly identify the associated members.|Optional|68.0|
|`groupCensusId`|String|ID of the group census. Required when you update existing group census member details.|Optional|68.0|
|`personAccountIds`|String[]|IDs of the Person Accounts used to identify the members to include when processing the group census. Member information is extracted from the specified accounts.|Optional|68.0|
|`policyEffectiveDate`|String|Date used to determine the policy version for generating or updating group census member details, in YYYY-MM-DD format. The specified date must fall between the policy version's `effectiveFromDate` and `effectiveToDate`.|Optional|68.0|
|`policyIds`|String[]|Policy IDs from which member information is retrieved for the specified contacts or accounts.|Optional|68.0|
|`shouldGenerateCsv`|Boolean|Indicates whether to create a CSV file with all the census data (`true`) or not (`false`).|Optional|68.0|
|`shouldIncludeMemberPlans`|Boolean|Indicates whether to include plan details for the members in the processed group census (`true`) or not (`false`). If set to `true`, the group census includes insurance plan details for each member.|Optional|68.0|

