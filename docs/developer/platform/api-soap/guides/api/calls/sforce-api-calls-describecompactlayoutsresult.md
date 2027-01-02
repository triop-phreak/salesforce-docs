---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56cfd054bca22e3975e93847744e4028be33dbca88da82d06bdae547a0a0fc44
title: DescribeCompactLayoutsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describecompactlayoutsresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describecompactlayoutsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2c8fbbe02f681dba6e6c8d47126f87607999cafd64cef1290cf8f8dd3cb83dc
products:
  - Salesforce Platform
---

# DescribeCompactLayoutsResult

Returns a DescribeCompactLayoutsResult object containing top-level record type information.

The `describeCompactLayouts()` call returns a DescribeCompactLayoutsResult object containing top-level record type information about the passed-in `sObjectType`, as well as a mapping of record types to compact layouts. Your client application can traverse this object to retrieve detailed metadata about the compact layout.

| Name                              | Type                             | Description                                                                                                                       |
| --------------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `compactLayouts`                  | DescribeCompactLayout[]          | List of all the compact layouts in use by the object.                                                                             |
| `defaultCompactLayoutId`          | ID                               | ID of the primary compact layout assigned to the object. The system default compact layout ID has a value of `null`.              |
| `recordTypeCompactLayoutMappings` | RecordTypeCompactLayoutMapping[] | Record type mapping(s) for the object. The compact layouts associated with the object may be mapped to more than one record type. |

## DescribeCompactLayout

Represents an individual item in the DescribeCompactLayout list.

| Name         | Type                          | Description                                                                                                                                                                                      |
| ------------ | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `actions`    | DescribeLayoutButtonSection[] | Array of one or more DescribeLayoutButtonSection items assigned to the compact layout. This list is set by Salesforce and is read-only.                                                          |
| `fieldItems` | DescribeLayoutItem[]          | Array of one or more fields assigned to the compact layout.                                                                                                                                      |
| `id`         | ID                            | Unique ID of this CompactLayout. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616). |
| `imageItems` | DescribeLayoutItem[]          | Array of one or more images assigned to the compact layout. This list is set by Salesforce and is read-only.                                                                                     |
| `label`      | string                        | Label of the compact layout.                                                                                                                                                                     |
| `name`       | string                        | API name of the compact layout.                                                                                                                                                                  |
| `objectType` | string                        | The name of the object to which the compact layout is assigned.                                                                                                                                  |

## RecordTypeCompactLayoutMapping

Represents a single record type mapping in the `recordTypeCompactLayoutMappings` field in a DescribeCompactLayoutsResult object. This object is a map of valid `recordTypeId` to `compactLayoutId`.

| Name                | Type    | Description                                                                                                                                                                                  |
| ------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `available`         | boolean | Indicates whether this record type is available (`true`) or not (`false`). Availability is used to display a list of available record types to the user when they are creating a new record. |
| `compactLayoutId`   | ID      | ID of the compact layout associated with this record type. This field has a value of `null` if the record type is associated with the system default compact layout.                         |
| `compactLayoutName` | string  | API name of the compact layout.                                                                                                                                                              |
| `recordTypeName`    | string  | API name of the record type.                                                                                                                                                                 |
| `recordTypeId`      | ID      | ID of the record type.                                                                                                                                                                       |
