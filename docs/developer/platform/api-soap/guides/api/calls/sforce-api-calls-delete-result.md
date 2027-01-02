---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d2085d365e368a6fd36382dca5ff1f54a6109845fb7d600aa870a5e67c8889d
title: DeleteResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-delete-result.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-delete-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a48626331b1b56d275227339bb159850448cf39d8471448fe27118ff853cb1ba
products:
  - Salesforce Platform
---

# DeleteResult

The `delete()` call returns an array of `DeleteResult` objects.

Each element in the `DeleteResult` array corresponds to the ID[] array passed as the [`ids`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-delete.md) parameter in the [`delete()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-delete.md) call. For example, the object returned in the first index in the `DeleteResult` array matches the object specified in the first index of the ID[] array.

A `DeleteResult` object has these properties.

| Name      | Type    | Description                                                                                                                                                                                                                                                              |
| --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `id`      | ID      | ID of an [sObject](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) that you attempted to delete. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616). |
| `success` | boolean | Indicates whether the [`delete()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-delete.md) call succeeded (`true`) or not (`false`) for this object.                                                                                                                                                 |
| `errors`  | Error[] | If an error occurred during the [`delete()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-delete.md) call, an array of one or more [Error](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#error) objects providing the error information.                                                            |
