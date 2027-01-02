---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4fa991ffabd78f640bf48cc14ef51c6de4332e8736f33d90eab279f9061e865
title: PerformQuickActionResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-performquickactionresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-performquickactionresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5c74d42892d9068662229b75b7c5d546891c7c45cea980d2784121e3d5768b9
products:
  - Salesforce Platform
---

# PerformQuickActionResult

The `performQuickActions()` call returns an array of PerformQuickActionResult objects.

| Name             | Type    | Description                                                                                                                                                          |
| ---------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `created`        | boolean | If `true`, the record was created successfully and if `false`, no record was created.                                                                                |
| `errors`         | Error[] | If an error occurred during the call, an array of one or more [Error](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#error) objects providing the error information. |
| `feedItemIds`    | ID[]    | Returns an array of unique identifiers of a feed item in the form of a string with IDs; in partner portals, a type with an ID is returned.                           |
| `ids`            | ID[]    | An array of IDs.                                                                                                                                                     |
| `success`        | boolean | If `true`, the action executed successfully. If `false`, the action failed.                                                                                          |
| `successMessage` | string  | Returns the message that displays to the user upon successful completion of the action.                                                                              |
