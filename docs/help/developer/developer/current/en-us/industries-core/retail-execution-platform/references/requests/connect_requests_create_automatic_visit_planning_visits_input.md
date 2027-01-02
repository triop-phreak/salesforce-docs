---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3557cdc9e02af419219c7d7badc745b15f10afc50c5a1a9ebce88ee5854d8bd7
title: Create Automatic Visit Planning Visits Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_create_automatic_visit_planning_visits_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_create_automatic_visit_planning_visits_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 550cbcad01f9f77bb603636f5d431b80f4bf92b66703434f40045740e93d02c6
products:
  - Consumer Goods
---
# Create Automatic Visit Planning Visits Input

Input representation to create visits for accounts and users based on visit planning criteria.

## JSON Example

```
{
  "visitSpecificationId": "a0Wxx0000000001AAA",
  "visitScheduleDate": "2026-08-17",
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "mode": "All",
  "accountTeamMemberPeriodIds": [
    "a0Kxx0000000001AAA"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`visitSpecificationId`|String|Specifies the VisitSpec ID. Visits are created based on related AccountVisitSchedulePlan records.|Required|68.0|
|`visitScheduleDate`|String|Specifies the date for generating visits in YYYY-MM-DD format, which must be today or later in the caller time zone.|Required|68.0|
|`internalOrganizationUnitId`|String|Specifies the Internal Organization Unit ID that contains the accounts.|Required|68.0|
|`mode`|String|Defines the scope mode. All creates visits for all eligible team members; Single creates for a specific user. Defaults to All.|Optional|68.0|
|`userIds`|String[]|Specifies the user IDs to filter visit creation. Required when mode is Single and must contain exactly one ID.|Optional|68.0|
|`accountIds`|String[]|Specifies the account IDs for which to create visits. Required if accountTeamMemberPeriodIds not provided. Maximum 2,000.|Optional|68.0|
|`accountTeamMemberPeriodIds`|String[]|Specifies the AccountTeamMemberPeriod IDs for creating visits. When provided, accountIds and userIds are ignored. Maximum 2,000.|Optional|68.0|
