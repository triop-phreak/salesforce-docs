---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ba36f3ef37dcaeca411b37879422736397bc9a9651c143df00b770ffb04e5a9
title: getFieldDisplayValue(record, field)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-get-field-display-value.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-field-display-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4ade422680662309ace58a3653deec951418649c0e41951151df74f1aca5382
products:
  - Salesforce Platform
---
# `getFieldDisplayValue(record, field)`

Gets the display value of a field. Spanning fields are supported.

The display value provides formatted and localized values based on the org’s locale settings. In some cases, the display value differs from the value of a field in its raw data form returned by [getFieldValue(record, field)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-field-value.md). For information about these cases, see [Field Value](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_field_value.htm).

## Syntax

```javascript
import { getFieldDisplayValue } from "lightning/uiRecordApi";
getFieldDisplayValue(record, field);
```

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                                                                                                                                                           | Required?                               |
| -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `record`       | Object | A [Record](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record.htm) object from which to retrieve the field value.                                                                                                                                                             | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `field`        | String | The API name of the field. The value can be either a string or reference to a field imported from `@salesforce/schema`. You can specify up to three **relationship fields** to reference parent objects and fields using this format: `<SObjectName>.<relationship-1>.<relationship-2>.<relationship-3>.<fieldName>`. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

A string that displays the field value. If the field doesn’t exist, this function returns `undefined`.

## Usage

To get a field’s display value, you can use the [getRecord](https://developer.salesforce.com/docs/platform/lwc/guide/wire-adapters/reference-wire-adapters-record.md) wire adapter which returns the property `record.data.fields.fieldName.displayValue`. However, to get the value of the property directly, call `getFieldDisplayValue(record, field)`.

The display value is returned in its localized and formatted form. For example, if your Salesforce locale is English (United States):

- Currency values are displayed in the format `$350,000,000`.
- Date values are displayed in the format `7/13/2019`.
- Date/time values are displayed in the format `6/17/2015 3:17 PM`.

`getFieldDisplayValue` returns undefined if a localized or formatted value is not available.

**See Also**

- [_Salesforce Help_: Salesforce Supported Locales and ICU Formats](https://help.salesforce.com/articleView?id=admin_locales_icu.htm)
