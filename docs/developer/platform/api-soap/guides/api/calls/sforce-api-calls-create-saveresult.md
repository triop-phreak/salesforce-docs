---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 697a40c93e4ad0827918a80674023e26a1e5ddad6272647a38308e6e9c1399b4
title: SaveResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-create-saveresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-create-saveresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9213a691e15b49370da0592e16f0fc4d2bf06413570707413e59842e5a2187e6
products:
  - Salesforce Platform
---

# SaveResult

The `create()` call returns an array of SaveResult objects.

Each element in the SaveResult array corresponds to the [sObject](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject)[] array passed as the [`sObjects`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-create.md) parameter in the [`create()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-create.md) call. For example, the object returned in the first index in the SaveResult array matches the object specified in the first index of the sObject[] array.

A SaveResult object has these properties.

| Name      | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`      | ID      | ID of the [sObject](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) that you attempted to [`create()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-create.md). If this field contains a value, then the object was created successfully. If this field is empty, then the object wasn’t created and the API returned error information instead.                                                                                                                                                                               |
| `success` | boolean | Indicates whether the [`create()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-create.md) call succeeded (`true`) or not (`false`) for this object.                                                                                                                                                                                                                                                                                                                                                                                   |
| `errors`  | Error[] | If an error occurred during the [`create()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-create.md) call, an array of one or more [Error](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#error) objects providing the error code and description. If your organization has active duplicate rules and a duplicate is detected, the SaveResult includes an Error with a data type of [DuplicateError](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_duplicateerror.htm). |
