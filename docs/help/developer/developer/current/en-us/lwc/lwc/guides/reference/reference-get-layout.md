---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96ca495099ab94c423533d1904ddff3a501809a7a77e617c8838dcfa48bcfb0c
title: getLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-get-layout.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bbd62eda884ca0a743c5a0bed6189c7b900bebd866994c69388bdb4c5466491
products:
  - Salesforce Platform
---
# getLayout

This wire adapter gets layout information, metadata, and data to build UI for one or more records. Use it instead of the deprecated [`lightning/getRecordUi`](https://developer.salesforce.com/docs/platform/lwc/guide/wire-adapters/reference-wire-adapters-record-ui.md).

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getLayout } from "lightning/uiLayoutApi";

export default class Example extends LightningElement {
  @wire(getLayout, { objectApiName: string, layoutType: string, mode: string, recordTypeId?: string })
  propertyOrFunction;
}
```

## User Interface API Resource

```html
GET /ui-api/layout/{objectApiName}
```

The `getLayout` wire adapter uses [this User Interface API resource](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_record_layout.htm), but doesn’t support all its parameters.

## Parameters

| Parameter Name  | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Required?                               |
| --------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `objectApiName` | String | A [supported object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm#ui_api_get_started_supported_objects).                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `layoutType`    | String | Layout type for the record. A string that contains one of these values: <ul><li>`Compact`—Use this value to get a layout that contains a record’s key fields.</li><li>`Full`—Use this value to get a full layout.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                             | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `mode`          | String | The access mode for the record. This value determines which fields to get from a layout. Layouts have different fields for create, edit, and view modes. For example, formula fields are rendered in view mode, but not in create mode because they’re calculated at run time, like formulas in a spreadsheet. Each string contains **one** of these values: <ul><li>`Create`—Use this mode if you intend to build UI that lets a user create a record.</li><li>`Edit`—Use this mode if you intend to build UI that lets a user edit a record.</li><li>`View`—Use this mode if you intend to build UI that displays a record.</li></ul> | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `recordTypeId`  | String | The ID of the record type (`RecordType` object) for the new record. If not provided, the default record type is used.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |                                         |

## Returns

- `data`-[Record Layout](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record_layout.htm#ui_api_responses_record_layout)
