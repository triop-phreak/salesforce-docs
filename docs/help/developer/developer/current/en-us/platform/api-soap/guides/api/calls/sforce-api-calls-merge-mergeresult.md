---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a3216361da0feb732453393ea37ae9f8171ce8070a0f7190a4b3d94a25a8040
title: MergeResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-merge-mergeresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-merge-mergeresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73efa72e43f9672d2af12151dbe137ace94727cd072051a052f0331f1612d589
products:
  - Salesforce Platform
---

# MergeResult

The `merge()` call returns an array of MergeResult objects.

A MergeResult object has these properties.

| Name                | Type    | Description                                                                                                                                                                                                           |
| ------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `errors`            | Error[] | If an error occurred during the [ `merge()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-merge.md) call, an array of one or more [Error](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#error) objects providing the error code and description. |
| `id`                | ID      | ID of the primary record, the record into which the other records were merged.                                                                                                                                        |
| `mergedRecordIds`   | ID[]    | ID of the records that were merged into the primary record. If successful, the values match mergeRequest.[`recordToMergeIds`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-merge.md).                                                             |
| `success`           | boolean | Indicates whether the merge was successful (`true`) or not (`false`).                                                                                                                                                 |
| `updatedRelatedIds` | ID[]    | ID of all related records that were moved (reparented) as a result of the merge, and that are viewable by the user sending the merge call.                                                                            |
