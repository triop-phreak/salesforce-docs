---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51b4be91a209fe6b4c15db2e448ae0366d3e9c9f83feb72f0a928b764f0ccba9
title: Insurance Census Summary Sync Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-census-summary-sync-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-census-summary-sync-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65f0646a15e4e3b5593e8182a7aa2cd0cbde2886ad5797c9684fcf52a01799f1
products:
  - Insurance
---

# Insurance Census Summary Sync Details

Output representation of an employee census summary synchronization.

## JSON Example


```nolang
{
  "isSuccess": true,
  "errors": null,
  "groupCensus": {
    "id": "a0B1x000000XXXXX",
    "memberOptOutCount": 5,
    "mbrWithoutDependentCount": 20,
    "memberWithOneChildCount": 15,
    "mbrWithMoreThan1ChldCount": 10,
    "mbrWithMoreThan2ChldCount": 5,
    "memberWithDependentCount": 30,
    "memberWithSpouseCount": 25,
    "totalMemberPlusDependent": 85,
    "totalDependents": 45,
    "totalMembers": 40,
    "fullTimeMemberCount": 35,
    "partTimeMemberCount": 5,
    "grpCensusGrpClassSummaryList": [
      {
        "id": "a0C1x000000YYYYY",
        "groupCensusId": "a0B1x000000XXXXX",
        "groupClassId": "a0D1x000000ZZZZZ",
        "memberOptOutCount": 2,
        "mbrWithoutDependentCount": 10,
        "memberWithOneChildCount": 5,
        "mbrWithMoreThan1ChldCount": 3,
        "mbrWithMoreThan2ChldCount": 2,
        "memberWithDependentCount": 10,
        "memberWithSpouseCount": 8,
        "totalMemberPlusDependent": 28,
        "totalDependents": 15,
        "totalMembers": 13,
        "fullTimeMemberCount": 12,
        "partTimeMemberCount": 1
      }
    ]
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|List\<[ConnectApi.ErrorRepresentation](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)>|List of errors that occurred during processing.|Small, 65.0|65.0|
|`groupCensus`|[Insurance Group Census Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-group-census-output.md)|Summary details for the group census.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|Small, 65.0|65.0|

