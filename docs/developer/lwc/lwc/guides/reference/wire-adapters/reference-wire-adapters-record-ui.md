---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4284add02ebef085bd73f2bb9f2cb96381f0ab0b67d09c2d2fad6c5772d6600d
title: getRecordUi (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-record-ui.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-record-ui.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d1cd03c66259b93744328cfaaf9f60bad440559b0957d16f8877e10b1534bd8
products:
  - Salesforce Platform
---
# `getRecordUi` (Deprecated)

Deprecated. This wire adapter gets layout information, metadata, and data to build UI for one or more records.

To create a UI for working with records, use the [`getLayout`](https://developer.salesforce.com/docs/platform/lwc/reference-get-layout.md) wire adapter instead.

**note:** As a deprecated feature, `getRecordUi` no longer updates and isn’t part of the “Services” under your master subscription agreement with Salesforce. Use this feature at your sole discretion, and make your purchase decisions only on the basis of generally available products and features. Salesforce doesn’t guarantee general availability of this feature within any particular time frame or at all, and we can discontinue it at any time. `getRecordUi` is for evaluation purposes only, not for production use. It’s offered as is and isn’t supported, and Salesforce has no liability for any harm or damage arising out of or in connection with it. All restrictions, Salesforce reservation of rights, obligations concerning the Services, and terms for related Non-Salesforce Applications and Content apply equally to your use of this feature.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getRecordUi } from 'lightning/uiRecordApi';

export default class Example extends LightningElement {
  @wire(getRecordUi, { recordIds: string|string[], layoutTypes: string|string[],
                        modes: string|string[], optionalFields?: string|string[] })
  propertyOrFunction;
}
```

## User Interface API Resource

```nolang
GET /ui-api/record-ui/{recordsIds}
```

The `getRecordUi` wire adapter uses this [User Interface API resource](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_record_ui.htm), but doesn’t support all its parameters.

## Parameters

- `recordIds`—(Required) IDs of records to load. A string or an array of strings. All record IDs must be from a [supported object](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md).
- `layoutTypes`—(Required) Layout types for the record. A string or an array of strings. Each string is one of these values:
  - `Compact`—Use this value to get a layout that contains a record’s key fields.
  - `Full`—Use this value to get a full layout.
- `modes`—(Required) The access mode for the record. This value determines which fields to get from a layout. Layouts have different fields for create, edit, and view modes. For example, formula fields are rendered in view mode, but not in create mode because they’re calculated at run time, like formulas in a spreadsheet.

  A string or an array of strings. Each string contains one of these values:

  - `Create`—Use this mode if you intend to build UI that lets a user create a record.
  - `Edit`—Use this mode if you intend to build UI that lets a user edit a record.
  - `View`—Use this mode if you intend to build UI that displays a record.

- `optionalFields`—An optional field name or an array of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error.

Read the data that's returned by the wire adapter using a property or function.

`propertyOrFunction`—A private property or function that receives the stream of data from the wire service.

- If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property.
- If a function is decorated with `@wire`, the results are returned in an object with a `data` property and an `error` property.


## Returns

- `data`—[Record UI](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record_ui.htm)

  In the response, don’t use the `recordTypeInfo` property. Instead, use the `recordTypeId` property, which is returned for every record.

- `error`—[`FetchResponse`](https://developer.salesforce.com/docs/platform/data/data-error.md)

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
- [Salesforce Objects Supported by lightning/ui\*Api Modules](https://developer.salesforce.com/docs/platform/lwc/reference-supported-objects.md)
