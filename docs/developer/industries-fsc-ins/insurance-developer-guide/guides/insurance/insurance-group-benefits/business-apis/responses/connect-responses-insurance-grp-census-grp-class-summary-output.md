---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3e4bff6af2a082b1879bd09d31c7c602b7a3067f003b5e318367fdcadd72682
title: Group Census Group Class Summary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-grp-census-grp-class-summary-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-grp-census-grp-class-summary-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aee3445e19a90bc7cbcd643a3c095e20164423ec7f68b706c5adb89773035f7
products:
  - Insurance
---

# Group Census Group Class Summary

Output representation of census summary data aggregated by group class.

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
|`fullTime​MemberCount`|Integer|Total number of full-time members for this group class.|Small, 65.0|65.0|
|`groupCensusId`|String|ID of the group census.|Small, 65.0|65.0|
|`groupClassId`|String|ID of the group class.|Small, 65.0|65.0|
|`id`|String|ID of the group census group class summary record.|Small, 65.0|65.0|
|`mbrWithMore​Than1Chld​Count`|Integer|Total number of members who have more than one child dependent for this group class.|Small, 65.0|65.0|
|`mbrWithMore​Than2ChldCount`|Integer|Total number of members who have more than two child dependents for this group class.|Small, 65.0|65.0|
|`mbrWithout​DependentCount`|Integer|Total number of members who have no dependents for this group class.|Small, 65.0|65.0|
|`memberOptOut​Count`|Integer|Total number of members who have actively opted out of all insurance plans for this group class.|Small, 65.0|65.0|
|`memberWith​DependentCount`|Integer|Total number of members who have at least one dependent of any type, such as spouse or children for this group class.|Small, 65.0|65.0|
|`memberWith​OneChildCount`|Integer|Total number of members who have exactly one child dependent for this group class.|Small, 65.0|65.0|
|`memberWith​SpouseCount`|Integer|Total number of members who have a spouse listed as a dependent for this group class.|Small, 65.0|65.0|
|`partTime​MemberCount`|Integer|Total number of part-time members for this group class.|Small, 65.0|65.0|
|`totalDependents`|Integer|Total number of dependents for this group class.|Small, 65.0|65.0|
|`totalMember​PlusDependent`|Integer|Total of all members and all their dependents for this group class.|Small, 65.0|65.0|
|`totalMembers`|Integer|Total number of members for this group class.|Small, 65.0|65.0|

