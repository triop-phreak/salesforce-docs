---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40f8f578072bfc7c972fefee0e73dc33666d0066e30d2974e66f801e76ca4651
title: lightning/stateManagerLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/state-managers/reference-state-manager-layout.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82380223a6502d0774f8f21faaa230bd83796c2d0003298e3517be6f4507716a
products:
  - Salesforce Platform
---
# `lightning/stateManagerLayout`

This state manager gets layout information, metadata, and data you can use to build a user interface for one or more records.

## Syntax

Record layout details depend on the object, record type, and layout type.

```javascript
import { LightningElement } from 'lwc';
import smLayout from "lightning/stateManagerLayout";

export default class Example extends LightningElement {

  const myLayout = smLayout({
    objectApiName: string,
    layoutType: string,
    mode: string,
    recordTypeId?: string });
}
```

### Configuration Functions

- `setConfig()`
  - : Provide the entire configuration as an object. This function is equivalent to the factory function when you create the state manager.
- `setObjectApiName()`
  - : Set the object API (developer) name.
- `setLayoutType()`
  - : Set the layout type: "Compact" or "Full".
- `setMode()`
  - : Set the layout mode: "Create", "Edit", or "View".
- `setRecordTypeId()`
  - : Set the record type for the object, in the form of a record type ID. When omitted, the default record type is used.

### State Manager Properties

- `status`
  - : The current status of the state manager. See [`status`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.
- `data`
  - : When `status` is "loaded", a [`RecordLayout`](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record_layout.htm#ui_api_responses_record_layout).
- `error`
  - : When `status` is "error", this property contains details. See [`error`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.

**See Also**

- [Nested State Manager Example](https://developer.salesforce.com/docs/platform/state-management/state-management-example-nested.md)
- [getLayout](https://developer.salesforce.com/docs/platform/lwc/reference-get-layout.md) wire adapter
- _User Interface API Developer Guide:_ [Get Record Layout Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_record_layout.htm)
