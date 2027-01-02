---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86e3ecbd5c7bb7ca8f055265d6733328f82e2d9675f99e15c03d97b594b40b97
title: DeleteByExampleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-deletebyexample-result.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-deletebyexample-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ee34111b3c5e5cb8ada168832ba343130d7118feeb3da4b8b018d6d4e6b7f7f
products:
  - Salesforce Platform
---

# `DeleteByExampleResult`

The `deleteByExample()` call returns an array of DeleteByExampleResult objects.

Each element in the DeleteByExampleResult array corresponds to the [sObject](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject)[] array passed in the `deleteByExample()` call. For example, the object returned in the first index in the DeleteByExampleResult array matches the sObject specified in the first index of the sObject[] array.

A DeleteByExampleResult object has these properties.

| Name       | Type    | Description                                                                                                                                                                                                                     |
| ---------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `entity`   | sObject | Details for the sObject that you attempted to delete.                                                                                                                                                                           |
| `rowCount` | long    | Indicates the number of rows that were deleted.                                                                                                                                                                                 |
| `success`  | boolean | Indicates whether the [`deleteByExample()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-deletebyexample.md) call succeeded (`true`) or not (`false`) for this object.                                                                                      |
| `errors`   | Error[] | If an error occurred during the [`deleteByExample()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-deletebyexample.md) call, an array of one or more [Error](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#error) objects providing the error information. |
