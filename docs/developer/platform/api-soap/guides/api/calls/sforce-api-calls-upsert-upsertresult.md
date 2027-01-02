---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8630d17f25d77f0106cc8e68693524f048276314c7181cd9095a404cd363dc6f
title: UpsertResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-upsert-upsertresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-upsert-upsertresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af3f934e451c9337cb124634a598f7745f245cab78fd1e069974caff9acc3a8f
products:
  - Salesforce Platform
---

# UpsertResult

The `upsert()` call returns an array of UpsertResult objects. Each element in the array corresponds to the sObject[] array passed as the `sObjects` parameter in the `upsert()` call. For example, the object returned in the first index in the UpsertResult array matches the object specified in the first index of the sObject[] array.

An UpsertResult object has these properties.

| Name      | Type    | Description                                                                                                                                                                                                                                                                                                                                 |
| --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `created` | boolean | Indicates whether the record was created (`true`) or updated (`false`).                                                                                                                                                                                                                                                                     |
| `errors`  | Error[] | If errors occurred during the call, an array of [Error](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#error) objects, providing the error code and description, is returned.                                                                                                                                                               |
| `id`      | ID      | If the call succeeded, the field contains the ID of the record that was either updated or created. If there was an error, the field is null. For more information, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616).                                  |
| `success` | boolean | Indicates whether the call succeeded (`true`) or not (`false`) for this object. If your organization has active duplicate rules and a duplicate is detected, the UpsertResult includes an Error with a data type of [DuplicateError](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_duplicateerror.htm). |
