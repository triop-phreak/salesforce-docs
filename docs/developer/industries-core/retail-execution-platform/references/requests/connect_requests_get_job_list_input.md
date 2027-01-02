---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31f160526db35ac76140e0fe569cd1abcab08009f0c45ccde63ebf05760083a4
title: Get Job List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_get_job_list_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_get_job_list_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87ce83748000849d0437cb7858002e9e7430d31ce03b665446d380a1ef230244
products:
  - Consumer Goods
---
# Get Job List Input

Input representation to retrieve assessment task records matching the supplied filters.

## JSON Example

```
{
  "fields": [
    "AssessmentTask.Status",
    "Account.Name"
  ],
  "assigneeIds": [
    "005xx0000000001AAA"
  ],
  "accountIds": [
    "001xx000003GadmAAC"
  ],
  "internalOrgUnitId": "0gJxx00000000srEAA",
  "inputDate": "2026-08-17"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fields`|String[]|Specifies the list of fields retrieved for each Assessment Task. Each entry is an EntityName.FieldName token, where EntityName is one of Account, Assessment Task.|Optional|68.0|
|`assigneeIds`|String[]|Specifies the list of user IDs to filter assessment tasks by assignees.|Required|68.0|
|`accountIds`|String[]|Specifies the list of account IDs to filter assessment tasks.|Required|68.0|
|`internalOrgUnitId`|String|Specifies the internal organization unit ID to scope the query.|Required|68.0|
|`inputDate`|String|Specifies the planning date in YYYY-MM-DD format. Must be today or a future date in the calling user's time zone.|Required|68.0|
