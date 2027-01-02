---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 629f76db5132bd974522cd83d05ee9e0b1a9d05277aa8963fbef55a1b300cccb
title: Materialize Account Team Member Periods Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_materialize_acct_team_member_periods_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_materialize_acct_team_member_periods_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 618c6514e30d3c5fce42400d04d62c3eac188cbc179a34380a4a20d4e383a3e9
products:
  - Consumer Goods
---
# Materialize Account Team Member Periods Input

Input representation to recalculate AccountTeamMemberPeriod records based on a territory's user and account memberships.

## JSON Example

```
{
  "territory2Id": "0MIxx0000004C9GGAU",
  "internalOrganizationUnitId": "0gJxx00000000srEAA"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`territory2Id`|String|Identifies the Territory2 whose user and account memberships determine the AccountTeamMemberPeriod records.|Optional|68.0|
|`internalOrganizationUnitId`|String|Identifies the InternalOrganizationUnit that defines the scope and ownership of the generated AccountTeamMemberPeriod records. The RootTerritory of this unit must be the hierarchy root of the specified territory.|Optional|68.0|
