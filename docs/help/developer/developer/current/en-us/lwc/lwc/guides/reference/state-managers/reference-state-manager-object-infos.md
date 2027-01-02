---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce2cf17300304d910e0019b160a5c4dc8cd6cc956d78e05c409f3277b38ccbe5
title: lightning/stateManagerObjectInfos
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/state-managers/reference-state-manager-object-infos.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-object-infos.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d6c208159f9fce20333a0769fb041aeb6bb6d3fc58430c0da6133304f3fff1e
products:
  - Salesforce Platform
---
# `lightning/stateManagerObjectInfos`

This state manager retrieves metadata about multiple objects. The response includes metadata describing each object’s fields, child relationships, record type, and theme.

## Syntax

`ObjectInfo` details depend on only the developer (API) names of the objects.

```javascript
import { LightningElement } from 'lwc';
import smObjectInfos from "lightning/stateManagerObjectInfos";

export default class Example extends LightningElement {

  const myObjectInfos = smObjectInfos({
    objectApiNames: string[] // array of object names
  });
}
```

### Configuration Functions

- `setConfig()`
  - : Provide the entire configuration as an object. This function is equivalent to the factory function when you create the state manager.
- `setObjectApiNames()`
  - : Set the object API (developer) names for the objects to retrieve metadata for. Provide an array of strings that represent supported object names.

### State Manager Properties

- `status`
  - : The current status of the state manager. See [`status`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.
- `data`
  - : When `status` is "loaded", a `results` object with [Object Info](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_object_info.htm) metadata and [status codes](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_errors.htm). See the [example response](#example-response) later in this topic.
- `error`
  - : When `status` is "error", this property contains details. See [`error`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.

### Example Response

Get the object metadata using `data.results`. The object metadata is returned in the same order that they’re requested. If a requested object contains an error, the error code and message are returned in `data.results[].result`. The `error` object is returned only if the server call fails.

```javascript
{
  "results": [
    {
      "result": ObjectInfo1,
      "statusCode": 200
    },
    {
      "result": ObjectInfo2,
      "statusCode": 200
    },
    {
      "result": [
                {
                    "errorCode": "FORBIDDEN",
                    "message": "You don't have access to this record. Ask your administrator for help or to request access."
                }
        ],
        "statusCode": 403
    }
  ]
}
```

**See Also**

- [getObjectInfos](https://developer.salesforce.com/docs/platform/lwc/wire-adapters/reference-wire-adapters-object-infos.md) wire adapter
- _User Interface API Developer Guide:_ [Get a Batch of Object Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_object_info_batch.htm)
