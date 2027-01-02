---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81f3629af6c6b8359dd775c427878ca5e3b5a51412fa27b1fd938b927a6323b2
title: getDataConnectorSourceObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-data-connector-source-object.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-data-connector-source-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 230cf1c65a19809edba77c0f1e7df0af1ad78976b5c0fc66183fc969034f4853
products:
  - Salesforce Platform
---
# `getDataConnectorSourceObject`

Retrieves a source object used by a CRM Analytics data connector.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDataConnectorSourceObject } from "lightning/analyticsWaveApi";

export default class GetDataConnectorSourceObject extends LightningElement {
  @api idOrApiName; // or fetch the ID
  @api soName; // or set the source object name
  @wire(getDataConnectorSourceObject, {
    connectorIdOrApiName: "$idOrApiName",
    sourceObjectName: "$soName",
  })
  onGetDataConnectorSourceObject({ data, error }) {
    if (error) {
      console.log("getDataConnectorSourceObject ERROR:", error);
    } else if (data) {
      console.log("getDataConnectorSourceObject RESPONSE:", data.name);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataConnectors/${connectorIdOrApiName}/sourceObjects/${sourceObjectName}
```

`getDataConnectorSourceObject` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectors_connectorid_sourceobjects_sourceobjectname.htm).

## Parameters

| Parameter Name         | Type   | Description                                        | Required?                                  |
| ---------------------- | ------ | -------------------------------------------------- | ------------------------------------------ |
| `connectorIdOrApiName` | String | The ID or developer name of the data connector.    | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `sourceObjectName`     | String | The source object name to request information for. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Source Object](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_source_object.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
