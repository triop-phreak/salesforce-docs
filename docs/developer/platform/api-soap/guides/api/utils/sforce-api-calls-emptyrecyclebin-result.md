---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c352d0f86ae4c1fc279314fc0f25f2398288507b436c9819291d0b88e2f94081
title: EmptyRecycleBinResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/utils/sforce-api-calls-emptyrecyclebin-result.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-emptyrecyclebin-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e6e1717916da98e1ee1c13d79db1245f7d53d3319b14efb60c8efdc967eb7bc
products:
  - Salesforce Platform
---

# EmptyRecycleBinResult

The `emptyRecycleBin()` call returns an array of EmptyRecycleBinResult objects. Each element in the array corresponds to an element in the ID[] array passed as the parameter in the `emptyRecycleBin()` call. For example, the object returned in the first index in the EmptyRecycleBinResult array matches the object specified in the first index of the ID[] array.

A EmptyRecycleBinResult object has the following properties:

| Name        | Type    | Description                                                                                                                                                                                                                                                                                               |
| ----------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`        | ID      | ID of an [sObject](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#sobject) that you attempted to delete from the Recycle Bin. For information about IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616). |
| `isSuccess` | boolean | Indicates whether the call succeeded (`true`) or not (`false`) for this record.                                                                                                                                                                                                                           |
| `errors`    | Error[] | If an error occurred during the call, an array of one or more [Error](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#error) objects providing the error information.                                                                                                                             |
