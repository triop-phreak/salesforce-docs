---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96178eb50d06e5d4579f2c010c43e2a89d6e60cf8af87b0fbb67c66e34778415
title: Materialize Account Team Member Periods Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_materialize_acct_team_member_periods_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_materialize_acct_team_member_periods_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dad0252136d708ee2ee4f08f50cf69a7eaa9597b7005a113da92233271fea7fe
products:
  - Consumer Goods
---
# Materialize Account Team Member Periods Result

Output representation of the materialize account team member periods operation.

## JSON Example

```
{
  "territory2Id": "0MIxx0000004C9GGAU",
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "insertedCount": 42,
  "updatedCount": 7,
  "deletedCount": 3
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`territory2Id`|String|Returns the Territory2 identifier that was processed.|68.0|
|`internalOrganizationUnitId`|String|Identifies the InternalOrganizationUnit that defines the scope of the processed records.|68.0|
|`insertedCount`|Integer|Specifies the number of AccountTeamMemberPeriod records inserted.|68.0|
|`updatedCount`|Integer|Specifies the number of AccountTeamMemberPeriod records updated.|68.0|
|`deletedCount`|Integer|Specifies the number of AccountTeamMemberPeriod records deleted.|68.0|
