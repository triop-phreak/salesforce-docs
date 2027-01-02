---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa13df0833ad1df1a6886d5fcb411fa536b61818d05389b45024c64ea0711b5d
title: Get Configuration Item History
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/operations-v2/query-getcihistory-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getcihistory-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd4349fc0d9d77a06a107e2e8fe9a439499d876df1dbd3b724fd40f9972c8a68
products:
  - Agentforce IT Service
---

# Get Configuration Item History

Perform a paginated retrieval of the audit trail for a specific configuration item. Returns a list of changes, including field-level modifications, timestamps, and user information.

## Special Access Rules

To query a configuration item history, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner
-   IT Service Configuration Item Type Reader

## Request

### JSON example

This example shows a sample request to retrieve the history of a specific configuration item.

```nolang
query GetConfigurationItemHistory {
   getConfigurationItemHistory(
       input: {
           id: "6780001"
           filters: [{ filterKey: TIME, fromValue: "1768545221848", operator: LESS_THAN_OR_EQUAL },
           { filterKey: OPERATION_TYPE, toValue: "EDIT", operator: CONTAINS }]
           pageNumber: 0
           pageSize: 10
           sort: { sortKey: OPERATION_TYPE, sortOrder: DESC }
       }
   ) {
       totalRecords
       cnfgItemAuditRecords {
           modifiedRecordId
           modifiedByUserId
           attributeChanges {
               attributeName
               originalValue
               modifiedValue
           }
           modifiedAttributes
           operationType
           userName
           valid
           time
           auditRecordId
           module
           parentConfigurationItemId
       }
   }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|Integer|The unique identifier of the Configuration Item record whose history is to be retrieved.|Required|67.0|
|`filters`|[Filters](#filters-properties)|List of filters.|Optional|67.0|
|`sort`|[Sort](#sort-properties)|Sort criteria.|Optional|67.0|
|`pageNumber`|Integer|The count of pages to return for results pagination.|Optional|67.0|
|`pageSize`|Integer|The maximum number of history records to return in each page.|Optional|67.0|

## Filters Properties

Use Filters to filter audit results.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filterKey`|String|The field to filter by. Valid values are: <ul><li>`TIME`</li><li>`OPERATION_TYPE`</li></ul>|Required|67.0|
|`operator`|String|The comparison operator to use for filtering. Valid values are: <ul><li>`EQUALS`—Matches a single exact value. Use with exactly one value in the values array.</li><li>`NOT_EQUALS`—Does not match a single exact value. Use with exactly one value in the values array.</li><li>`CONTAINS`—Matches if the field contains the specified value. Use with exactly one value in the values array.</li><li>`NOT_CONTAINS`—Matches if the field does not contain the specified value. Use with exactly one value in the values array.</li><li>`GREATER_THAN`—Matches if the field value is greater than the specified value. Use with exactly one value in the values array.</li><li>`GREATER_THAN_OR_EQUAL`—Matches if the field value is greater than or equal to the specified value. Use with exactly one value in the values array.</li><li>`LESS_THAN`—Matches if the field value is less than the specified value. Use with exactly one value in the values array.</li><li>`LESS_THAN_OR_EQUAL`—Matches if the field value is less than or equal to the specified value. Use with exactly one value in the values array.</li><li>`IS_BETWEEN`—Matches if the field value is between two specified values (inclusive). Use with exactly two values in the values array.</li><li>`NOT_BETWEEN`—Matches if the field value is not between two specified values (inclusive). Use with exactly two values in the values array.</li></ul>|Required|67.0|
|`fromValue`|String|First value of the `filterKey`.|Required|67.0|
|`toValue`|String|Second value of the `filterKey`. Required if the `FilterOperator` requires two values.|Optional|67.0|
|`value`|String|Filter value for single-value operators.|Optional|67.0|

## Sort Properties

Use SortCriteria to specify how search results should be ordered.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sortKey`|String|The field name to use for sorting the search results. <ul><li>`TIME`</li><li>`OPERATION_TYPE`</li></ul>|Required|67.0|
|`sortOrder`|String|The sort direction for the results. Valid values are: <ul><li>`ASC`</li><li>`DESC`</li></ul>|Required|67.0|

## Response

### JSON example

This example is a sample response from the `getConfigurationItemHistory` query.

```nolang
{
   "data": {
       "getConfigurationItemHistory": {
           "totalRecords": 7,
           "cnfgItemAuditRecords": [
               {
                   "modifiedRecordId": "6780001",
                   "modifiedByUserId": "470701",
                   "attributeChanges": [
                       {
                           "attributeName": "Status",
                           "modifiedValue": "In Build",
                           "originalValue": ""
                       },
                       {
                           "attributeName": "IP Address",
                           "modifiedValue": "192.168.172.45",
                           "originalValue": ""
                       },
                       {
                           "attributeName": "Approval State",
                           "modifiedValue": "Awaiting Approval",
                           "originalValue": ""
                       }
                   ],
                   "modifiedAttributes": [],
                   "operationType": "EDIT_CMDBCI",
                   "userName": "00Dxx00J5TkgqCi 00Dxx00J5TkgqCi",
                   "valid": true,
                   "time": 1768305455444,
                   "auditRecordId": "36051312",
                   "module": "CMDBCI",
                   "parentConfigurationItemId": "6780001"
               },
               {
                   "modifiedRecordId": "6780001",
                   "modifiedByUserId": "470701",
                   "attributeChanges": [
                       {
                           "attributeName": "Status",
                           "modifiedValue": "In Test",
                           "originalValue": "In Build"
                       }
                   ],
                   "modifiedAttributes": [],
                   "operationType": "EDIT_CMDBCI",
                   "userName": "00Dxx00J5TkgqCi 00Dxx00J5TkgqCi",
                   "valid": true,
                   "time": 1768306294383,
                   "id": "36056961",
                   "module": "CMDBCI",
                   "parentConfigurationItemId": "6780001"
               }
           ]
       }
   }
}
```

### CnfgItemAuditRecords

|Field|Type|Description|Available Version|
|-----|----|-----------|-----------------|
|`auditRecordId`|ID|The unique identifer of the audit record.|67.0|
|`modifiedRecordId`|ID|The unique identifier of the object that was modified.|67.0|
|`parentConfigurationItemId`|ID|The unique identifier of the parent object.|67.0|
|`operationType`|String|The operation type.|67.0|
|`modifiedByUserId`|String|The unique identifier of the user who performed the update.|67.0|
|`modifiedOn`|BigInterger|The date and time the object was last updated.|67.0|
|`attributeChanges`|[List](#auditrecorddetails)|The list of attributes updated.|67.0|
|`modifiedAttributes`|[List](#auditrecorddetails)|The list of updated attribute instances.|67.0|

### AuditRecordDetails

|Field|Type|Description|Available Version|
|-----|----|-----------|-----------------|
|`attributeName`|Boolean|The name of the updated attribute.|67.0|
|`originalValue`|String|The original value before an update was performed.|67.0|
|`modifiedValue`|String|The value after an update was performed.|67.0|

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`cnfgItemAuditRecords`|[CnfgItemAuditRecords](#cnfgitemauditrecords)|List of changes to the Configuration Item record.|67.0|
|`totalRecords`|Integer|The total number of records that match the filter criteria across all pages, regardless of pagination.|67.0|

