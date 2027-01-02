---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c59789db44b6086ac854096e37510b0b4bd34df2ab18260f5fdbb9b9fd52af36
title: GetDeletedResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-getdeleted-getdeletedresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getdeleted-getdeletedresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3651e1dfe50bddaa52d2eb54f78b7bf4709b1ec3acb67602c58f91c5b1716a5
products:
  - Salesforce Platform
---

# GetDeletedResult

The `getDeleted()` call returns a GetDeletedResult object that contains an array of `deletedRecords` records.

A GetDeletedResult object has these fields.

| Name                    | Type                               | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `earliestDateAvailable` | dateTime                           | For the object type of the [`getDeleted()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getdeleted.md) call, the timestamp (Coordinated Universal Time (UTC)—not local— timezone) of the last physically deleted object. If this value is less than [`endDate`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getdeleted.md), the call fails, and you must resync your data before performing another replication.                                                                                                                                                                                         |
| `deletedRecords[]`      | [deletedRecords=](#deletedrecords) | Array of the deleted records that satisfy the start and end dates specified in the [`getDeleted()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getdeleted.md) call.                                                                                                                                                                                                                                                                                                                                                                                                          |
| `latestDateCovered`     | dateTime                           | The timestamp (Coordinated Universal Time (UTC)—not local— time zone) of the last date covered in the [`getDeleted()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getdeleted.md) call. If there’s a value, it’s less than or equal to [`endDate`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getdeleted.md). A value here indicates that, for safety, you must use this value for the [`startDate`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getdeleted.md) of your next call to capture the changes that started after this date but didn’t complete before `endDate` and were, therefore, not returned in the previous call. |

## deletedRecords

A GetDeletedResult object contains an array of `deletedRecords`records.

`deletedRecords` records contain these properties.

| Name          | Type     | Description                                                                                                                                                                          |
| ------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `deletedDate` | dateTime | Date and time (Coordinated Universal Time (UTC)—not local—timezone) when this record was deleted. This information is obtained using the `SystemModstamp` system field if available. |
| `id`          | ID       | ID of an [sObject](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) that has been deleted.                                                                                    |
