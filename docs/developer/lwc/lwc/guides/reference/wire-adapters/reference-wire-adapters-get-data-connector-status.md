---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2164cd80adc90139435b29bec67f0498a0a47523de157e5ddb6ec1920a69ca02
title: getDataConnectorStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-data-connector-status.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-data-connector-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e46f4c23fef2051c02895f70f7a23c31e74f0dacf61aff8cd253b22f0c306ae
products:
  - Salesforce Platform
---
# `getDataConnectorStatus`

Retrieves the status for a specific CRM Analytics data connector by ID or developer name.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDataConnectorStatus } from "lightning/analyticsWaveApi";

export default class GetDataConnectorStatus extends LightningElement {
  @api idOrApiName; // or fetch the ID or developer name
  @wire(getDataConnectorStatus, {
    connectorIdOrApiName: "$idOrApiName",
  })
  onGetDataConnectorStatus({ data, error }) {
    if (error) {
      console.log("getDataConnectorStatus(${connectorIdOrApiName}) ERROR:", error);
    } else if (data) {
      console.log("getDataConnectorStatus(${connectorIdOrApiName}) RESPONSE:", data.status);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataConnectors/${connectorIdOrApiName}/status
```

`getDataConnectorStatus` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectors_connectorid_status.htm).

## Parameters

| Parameter Name         | Type   | Description                                     | Required?                                  |
| ---------------------- | ------ | ----------------------------------------------- | ------------------------------------------ |
| `connectorIdOrApiName` | String | The ID or developer name of the data connector. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Data Connector Status](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_data_connector_status.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
