---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e109b7633f6bd73d71366d42393642912c707b0a799cb92475472e7a2e69a5c0
title: getDataConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-data-connector.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-data-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 319ea0e316a1be767babc80f264d9b99ab0e83cbfe4e883017b71fc36a35cdd5
products:
  - Salesforce Platform
---
# `getDataConnector`

Retrieves a specific CRM Analytics data connector by ID or developer name.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDataConnector } from "lightning/analyticsWaveApi";

export default class GetDataConnector extends LightningElement {
  @api idOrApiName; // or fetch the ID or developer name
  @wire(getDataConnector, {
    connectorIdOrApiName: "$idOrApiName",
  })
  onGetDataConnector({ data, error }) {
    if (error) {
      console.log("getDataConnector(${connectorIdOrApiName}) ERROR:", error);
    } else if (data) {
      console.log("getDataConnector(${connectorIdOrApiName}) RESPONSE:", data.connectorType);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataConnectors/${connectorIdOrApiName}
```

`getDataConnector` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectors_connectorid.htm).

## Parameters

| Parameter Name         | Type   | Description                                     | Required?                                  |
| ---------------------- | ------ | ----------------------------------------------- | ------------------------------------------ |
| `connectorIdOrApiName` | String | The ID or developer name of the data connector. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Data Connector](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_data_connector.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
