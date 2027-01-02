---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9f7b6dae52474120e42abe9b78d1ff3d40368b13ff9ef29b0de8a6eebce61a6
title: lightning/stateManagerRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/state-managers/reference-state-manager-record.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97266d18b48b0c45ca766239f148b528bccc94a98815a7e1dfd134cb9976d978
products:
  - Salesforce Platform
---
# `lightning/stateManagerRecord`

This state manager gets record data.

## Syntax

Record retrieval requires a record ID, and a list of fields you want for the record.

```javascript
import { LightningElement } from 'lwc';
import smRecord from "lightning/stateManagerRecord";

export default class Example extends LightningElement {

  const myRecord = smRecord({
    recordId: string,
    fields: string[],
    optionalFields?: string[]
  });
}
```

### Configuration Functions

- `setConfig()`
  - : Provide the entire configuration as an object. This function is equivalent to the factory function when you create the state manager.
- `setRecordId()`
  - : Set the record ID of the record to retrieve.
- `setFields()`

  - : Set the record fields to retrieve. Provide field or an array of fields to return. Specify field names in the format `ObjectApiName.FieldName`, or use `@salesforce/schema` items.

    If the context user doesn’t have access to a field, an error is returned. Use `optionalFields` if you’re not sure whether the context user has access to a field and you don’t want the state manager to return an error if they don’t.

- `setOptionalFields()`

  - : Set the record fields to retrieve. Provide field or an array of fields to return. Specify field names in the format `ObjectApiName.FieldName`, or use `@salesforce/schema` items.

    Optional fields don't cause an error if the context user doesn’t have access to a field.

### State Manager Properties

- `status`
  - : The current status of the state manager. See [`status`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.
- `data`

  - : When `status` is "loaded", a [Record](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record.htm).

    In the Record response, don’t use the `recordTypeInfo` property. Instead, use the `recordTypeId` property, which is returned for every record.

- `error`
  - : When `status` is "error", this property contains details. See [`error`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.

**See Also**

- [Nested State Manager Example](https://developer.salesforce.com/docs/platform/state-management/state-management-example-nested.md)
- [getRecord](https://developer.salesforce.com/docs/platform/lwc/wire-adapters/reference-wire-adapters-record.md) wire adapter
- _User Interface API Developer Guide:_ [Get a Record](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_record_get.htm)
