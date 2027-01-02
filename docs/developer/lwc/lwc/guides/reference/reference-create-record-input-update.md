---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c8ddc643681c85489228adbb5a5fc21dd63585f597b48c6c720d48a62eec4ad
title: createRecordInputFilteredByEditedFields(recordInput, originalRecord)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-create-record-input-update.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-create-record-input-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04428c6a485565dc76cb20949d291f5710a221b2175227f2d87f81256ef61399
products:
  - Salesforce Platform
---
# `createRecordInputFilteredByEditedFields(recordInput, originalRecord)`

Creates a RecordInput object with a list of fields that have been edited from their original values to pass in a call to `updateRecord(recordInput)`.

## Syntax

```javascript
import { createRecordInputFilteredByEditedFields } from 'lightning/uiRecordApi';
createRecordInputFilteredByEditedFields(recordInput: Record, originalRecord: Record): Record
```

## User Interface API Resource

```html
PATCH /ui-api/records/{recordId}
```

`createRecordInputFilteredByEditedFields` uses this [User Interface API resource](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_record_patch.htm), but doesn’t support all its parameters.

## Parameters

| Parameter Name   | Type   | Description                                                                                                                                                                        | Required?                               |
| ---------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `recordInput`    | Object | A [RecordInput](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_requests_record_input.htm) object to filter.                                             | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `originalRecord` | Object | A [Record](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record.htm#ui_api_responses_record) object that contains the original field values. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

An object with a list of fields that have been edited from their original values (excluding `Id` which is always included).
