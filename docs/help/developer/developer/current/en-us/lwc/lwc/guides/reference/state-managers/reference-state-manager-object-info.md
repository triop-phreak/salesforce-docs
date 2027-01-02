---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f06af4cb346d69a83663991c663b585f8477c18932c4ce21be43cbd809a0ecb
title: lightning/stateManagerObjectInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/state-managers/reference-state-manager-object-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-object-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31bf2086101234703da8477791ea2c2f8d9006341f9f74d2eb82632f7f33056c
products:
  - Salesforce Platform
---
# `lightning/stateManagerObjectInfo`

This state manager retrieves metadata about a specific object. The response includes metadata describing the object’s fields, child relationships, record types, and theme.

## Syntax

`ObjectInfo` details depend on only the developer (API) name of the object.

```javascript
import { LightningElement } from 'lwc';
import smObjectInfo from "lightning/stateManagerObjectInfo";

export default class Example extends LightningElement {

  const myObjectInfo = smObjectInfo({
    objectApiName: string
  });
}
```

### Configuration Functions

- `setConfig()`
  - : Provide the entire configuration as an object. This function is equivalent to the factory function when you create the state manager.
- `setObjectApiName()`
  - : Set the object API (developer) name.

### State Manager Properties

- `status`
  - : The current status of the state manager. See [`status`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.
- `data`
  - : When `status` is "loaded", an [`ObjectInfo`](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_object_info.htm#ui_api_responses_object_info).
- `error`
  - : When `status` is "error", this property contains details. See [`error`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.

**See Also**

- [getObjectInfo](https://developer.salesforce.com/docs/platform/lwc/wire-adapters/reference-wire-adapters-object-info.md) wire adapter
- _User Interface API Developer Guide:_ [Get Object Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_object_info.htm)
