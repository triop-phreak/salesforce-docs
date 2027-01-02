---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f93d1d41f591c0e3cff12833cafad266a5c658d79b74e6d6b6df2c968aa2e195
title: SaveResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-update-saveresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-update-saveresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fda0f0d4cb392450e423468566e1f6837307924d5315f68344e255a5239a5e1
products:
  - Salesforce Platform
---

# SaveResult

The `update()` call returns an array of SaveResult objects.

Each element in the SaveResult array corresponds to the [sObject](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject)[] array passed as the `sObjects` parameter in the `update()` call. For example, the object returned in the first index in the SaveResult array matches the object specified in the first index of the sObject[] array.

A SaveResult object has these properties.

| Name      | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`      | ID      | ID of an sObject that you successfully updated. If this field contains a value, then the object was updated successfully. If this field is empty, then the object wasn’t updated and the API returned error information instead.                                                                                                                                                                                                                                             |
| `success` | boolean | Indicates whether the `update()` call succeeded (`true`) or not (`false`) for this object.                                                                                                                                                                                                                                                                                                                                                                                   |
| `errors`  | Error[] | If an error occurred during the `update()` call, an array of one or more [Error](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#error) objects providing the error code and description. If your organization has active duplicate rules and a duplicate is detected, the SaveResult includes an Error with a data type of [DuplicateError](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_duplicateerror.htm). |
