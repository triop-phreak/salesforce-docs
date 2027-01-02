---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fec2fbf1bc5e6b3fc7ceda3585b8318a4e05cf1dae00c99a4572ea6f63261682
title: Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/api-ui/responses/ui-api-responses-record.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ui-api-responses-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00ddbc1a28fe37664ac622e126209f5d1b4e459f5f6438ad36e171cf2d0a1f79
products:
  - Industry Solutions
---

# Record

The field data, API name, child relationship data, and record type information for a record.

| Property Name        | Type                                                                                                                                         | Description                                                                                                                                                                                      | Filter Group and Version | Available Version |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `apiName`            | String                                                                                                                                       | The API name for this record.                                                                                                                                                                    | Small, 41.0              | 41.0              |
| `childRelationships` | Map\<String, [Record Collection](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record_collection.htm)> | The child relationship data for this record.                                                                                                                                                     | Small, 41.0              | 41.0              |
| `fields`             | Map\<String, [Field Value](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_field_value.htm)>             | The field data for this record, matching the requested layout and mode.                                                                                                                          | Small, 41.0              | 41.0              |
| `id`                 | String                                                                                                                                       | The ID of this record.                                                                                                                                                                           | Small, 41.0              | 41.0              |
| `lastModifiedById`   | String                                                                                                                                       | The ID of the user who last updated this record.                                                                                                                                                 | Small, 44.0              | 44.0              |
| `lastModifiedDate`   | String                                                                                                                                       | The date and time when a user last modified this record. Date and time information is in ISO 8601 format.                                                                                        | Small, 44.0              | 44.0              |
| `recordTypeId`       | String                                                                                                                                       | The record type ID for this record.                                                                                                                                                              | Small, 48.0              | 48.0              |
| `recordTypeInfo`     | [Record Type Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record_type_info.htm)                 | The record type info for this record, if any.<br>This property is returned for only two levels of nested records. Instead, use `recordTypeId`, which is returned for every record in a response. | Small, 41.0              | 41.0              |
| `systemModstamp`     | String                                                                                                                                       | The date and time when a user or an automated process (such as a trigger) last modified this record. Date and time information is in ISO 8601 format.                                            | Small, 44.0              | 44.0              |
