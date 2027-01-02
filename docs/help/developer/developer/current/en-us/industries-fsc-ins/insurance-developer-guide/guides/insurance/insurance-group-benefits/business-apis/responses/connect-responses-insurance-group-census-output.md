---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 436a997272400c597adfae747397af4b554fcacf74287735b2ceb9247cb87a8a
title: Insurance Group Census Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-group-census-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-group-census-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af080e2c02d3decddf81aa7e9a6dbd5a5a3afe5e75e7248c511d7c99a3e1a30e
products:
  - Insurance
---

# Insurance Group Census Details

Output representation of group census summary data.

## JSON Example


```nolang
{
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
|`fullTimeMemberCount`|Integer|Total number of full-time members.|Small, 65.0|65.0|
|`grpCensus​GrpClass​SummaryList`|[Group Census Group Class Summary](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-grp-census-grp-class-summary-output.md)[]|List of census summaries that are aggregated by group class.|Small, 65.0|65.0|
|`id`|String|ID of the group census summary.|Small, 65.0|65.0|
|`mbrWith​MoreThan1​ChldCount`|Integer|Total number of members who have more than one child dependent.|Small, 65.0|65.0|
|`mbrWith​MoreThan2​ChldCount`|Integer|Total number of members who have more than two child dependents.|Small, 65.0|65.0|
|`mbrWithout​Dependent​Count`|Integer|Total number of members who have no dependents.|Small, 65.0|65.0|
|`memberOpt​OutCount`|Integer|Total number of members who have opted out of all insurance plans.|Small, 65.0|65.0|
|`memberWith​DependentCount`|Integer|Total number of members who have at least one dependent of any type.|Small, 65.0|65.0|
|`memberWith​OneChildCount`|Integer|Total number of members who have exactly one child dependent.|Small, 65.0|65.0|
|`memberWith​SpouseCount`|Integer|Total number of members who have a spouse listed as a dependent.|Small, 65.0|65.0|
|`partTime​MemberCount`|Integer|Total number of part-time members.|Small, 65.0|65.0|
|`totalDependents`|Integer|Total of all dependent records across all members in the census.|Small, 65.0|65.0|
|`totalMember​PlusDependent`|Integer|Total of all members and all their dependents.|Small, 65.0|65.0|
|`total​Members`|Integer|Total number of primary members in the census.|Small, 65.0|65.0|

