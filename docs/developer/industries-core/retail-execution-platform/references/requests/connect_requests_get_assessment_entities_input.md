---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c4a60ab511651e0c427688e8000b004e46fbda144dcdffe736d1f6b2b064b8e
title: Get Assessment Entities Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_get_assessment_entities_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_get_assessment_entities_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 811f2ec8ca6e6539061307547ec479414d75befd76a498fa8a43e1f804b1ea0c
products:
  - Consumer Goods
---
# Get Assessment Entities Input

Input representation to retrieve records matching the supplied filters, one page at a time.

## JSON Example

```
{
  "entityType": "ACCOUNT",
  "fields": [
    "Account.Name"
  ],
  "assessmentTaskDefinitionId": "a0Exx0000000001AAA",
  "internalOrgUnitId": "0gJxx00000000srEAA",
  "pageSize": 20
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`entityType`|String|The object type to fetch. Currently only ACCOUNT is supported; additional types may be added without an API change.|Required|68.0|
|`fields`|String[]|Fields to return for each record, as "EntityName.FieldName" tokens. The set of objects available depends on entityType. A field may be absent from a record when that record has no value for it. Example: "Account.Name".|Required|68.0|
|`assessmentTaskDefinitionId`|String|Required Assessment Task Definition ID. Records already assigned to this Assessment Task Definition are flagged with isAssigned in the response.|Required|68.0|
|`internalOrgUnitId`|String|Required Internal Organization Unit ID. Records are scoped to this Internal Organization Unit.|Required|68.0|
|`filters`|Object|Optional filters, combined with AND across keys and matching any of the values within each key. Each key is an "EntityName.FieldName" token and each value is a non-empty list. Text fields match by contains; other fields match exactly.|Optional|68.0|
|`searchTerm`|String|Optional search term. When provided, only records whose name contains this value (case-insensitive) are returned, combined with any filters.|Optional|68.0|
|`sortBy`|String|Optional "EntityName.FieldName" token to sort the results by. When omitted and no searchTerm is supplied, records already assigned to the Assessment Task Definition are returned first, followed by the rest.|Optional|68.0|
|`sortOrder`|String|Sort direction when sortBy is provided. Defaults to ASC.|Optional|68.0|
|`pageSize`|Integer|Maximum records to return per page. Defaults to 20; capped at 100.|Optional|68.0|
|`pageSegment`|String|Opaque pagination token. Echo the "nextPageSegment" value from the prior response to fetch the next page; omit for the first page. A value that does not match the request's search/sort mode yields a 400.|Optional|68.0|
|`pageLastRecordId`|String|Opaque pagination token. Echo the "nextPageLastRecordId" value from the prior response to fetch the next page; omit for the first page. An invalid value yields a 400.|Optional|68.0|
|`pageOffset`|Integer|Opaque pagination token. Echo the "nextPageOffset" value from the prior response to fetch the next page; omit for the first page. A negative value yields a 400.|Optional|68.0|
