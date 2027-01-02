---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18595cda4348728af9214101052682af276bbb11e2995d1e39a746fff2a8923d
title: Visit Planning Accounts Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_visit_planning_accounts_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_visit_planning_accounts_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec298c27d88de5091333dad9b7b2c29dd6e67bd688ab6a1a458341ce5d612d97
products:
  - Consumer Goods
---
# Visit Planning Accounts Input

Input representation to retrieve customer accounts eligible for visit planning on a specified date.

## JSON Example

```
{
  "fields": [
    "Account.Name",
    "Account.BillingCity"
  ],
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "visitScheduleDate": "2026-08-17",
  "mode": "All"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fields`|String[]|Specifies the fields to return for each account in EntityName.FieldName format. Supported objects are Account, AccountInternalOrgUnit, and AccountRole.|Required|68.0|
|`internalOrganizationUnitId`|String|Specifies the Internal Organization Unit ID that contains the accounts.|Required|68.0|
|`visitScheduleDate`|String|Specifies the planning date in YYYY-MM-DD format, which must be today or later in the caller time zone.|Required|68.0|
|`mode`|String|Defines the scope mode. All returns accounts for any team member; Single returns accounts for a specific user. Defaults to All.|Optional|68.0|
|`userIds`|String[]|Specifies the user IDs to filter accounts. Required when mode is Single and must contain exactly one ID.|Optional|68.0|
|`filters`|Object|Defines optional filters to narrow results with AND logic between groups and OR logic within each group. String values use contains-match.|Optional|68.0|
|`searchTerm`|String|Specifies an optional search term to filter by account name using case-insensitive contains-match.|Optional|68.0|
