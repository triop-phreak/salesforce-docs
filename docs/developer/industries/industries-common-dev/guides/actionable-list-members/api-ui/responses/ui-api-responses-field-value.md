---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 225a193a60be4dca9871bb1fa464c7d77ecd20216ef4965d8c4bfc8acc5d9eed
title: Field Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/api-ui/responses/ui-api-responses-field-value.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ui-api-responses-field-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb262edc54f8252a95d23f5ba94a0f5ae475fbf28dca6228836babbc2c46d1b2
products:
  - Industry Solutions
---

# Field Value

The raw and displayable field values for a field in a record.

| Property Name  | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Filter Group and Version | Available Version |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `displayValue` | String | The displayable value for a field.<br>This field is non-null in these cases.<br><ul><li>The `value` property can be localized to the context user’s language.</li><li>The `value` property is a date or currency that can be formatted for display.<br>If the [`dataType`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ui-api-responses-field.md) of a field is `Date` or `DateTime`, it uses the short format in this [table](https://help.salesforce.com/articleView?id=admin_supported_date_time_format.htm&type=5).<br>If the `dataType` of a field is `Currency`, it uses the format in this [table](https://help.salesforce.com/articleView?id=admin_supported_currencies.htm&type=5).</li><li>The `value` property is a related record.</li></ul> | Small, 41.0              | 41.0              |
| `value`        | Object | The value of a field in its raw data form. <br>If the field is a related record, the raw value contains a nested [Record](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ui-api-responses-record.md#record) response body.<br>If this value is `null`, the `displayValue` is also `null`.<br>Date and time information is in ISO 8601 format.                                                                                                                                                                                                                                                                                                                                                                                                               | Small, 41.0              | 41.0              |
