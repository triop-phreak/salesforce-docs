---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6fcb05bd1ae6b610ac290d7ae9a424acfa2ef3388143870ede746ae796b4234
title: Visit Planning Available Users Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_visit_planning_available_users_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_visit_planning_available_users_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87b245f35b184f6cc68e15995ee4f545f87943131c88334545153782f5f51ed4
products:
  - Consumer Goods
---
# Visit Planning Available Users Input

Input representation to retrieve ATMP-backed user and account assignments for visit planning.

## JSON Example

```
{
  "accountIds": [
    "001xx000003GadmAAC"
  ],
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "visitScheduleDate": "2026-08-17",
  "planningMode": "Automatic",
  "visitSpecificationId": "a0Wxx0000000001AAA"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountIds`|String[]|Specifies the account IDs to find available users for. Maximum 2,000.|Required|68.0|
|`internalOrganizationUnitId`|String|Specifies the Internal Organization Unit ID that contains the accounts.|Required|68.0|
|`visitScheduleDate`|String|Specifies the planning date in YYYY-MM-DD format, which must be today or later in the caller time zone.|Required|68.0|
|`planningMode`|String|Defines the planning mode. When set to Automatic, the visitSpecificationId is required. For AssessmentBased, visitSpecificationId is optional.|Required|68.0|
|`visitSpecificationId`|String|Specifies the Visit Specification ID. Required for Automatic mode and optional for AssessmentBased mode.|Optional|68.0|
|`fields`|String[]|Specifies the fields to include in response in EntityName.FieldName format. Supported objects are Account and User. Subject to field-level security.|Optional|68.0|
|`filters`|Object|Defines optional filters to narrow results with AND logic between groups and OR logic within each group. String values use contains-match.|Optional|68.0|
|`searchTerm`|String|Specifies an optional search term to filter by account or user name using case-insensitive contains-match.|Optional|68.0|
