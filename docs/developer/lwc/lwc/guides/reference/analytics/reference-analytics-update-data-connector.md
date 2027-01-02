---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d887f1dd0c6358c37fbf401a37d49b89ad6877c3398fed10e3e1e95503483d90
title: updateDataConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-data-connector.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-data-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca522b2682f98ee331c14f6aa0795cfb83e2e224d6d244c76b53a28e8008d0d2
products:
  - Salesforce Platform
---
# `updateDataConnector`

Updates a CRM Analytics data connector.

## Syntax

```javascript
import { updateDataConnector } from 'lightning/analyticsWaveApi';
updateDataConnector({ connectorIdOrApiName: string, dataConnector : DataConnectorInput }): Promise<DataConnector>
```

## CRM Analytics API Resource

```html
PATCH /wave/dataConnectors/${connectorIdOrApiName}
```

`updateDataflowJob` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectors_connectorid.htm).

## Parameters

| Parameter Name         | Type   | Description                                                                                                                                                                                                    | Required?                                  |
| ---------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `connectorIdOrApiName` | String | The ID or developer name of the data connector.                                                                                                                                                                | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `dataConnector`        | Object | The data connector instance to update. Use a [Data Connector Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_data_connector_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Data Connector](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_data_connector.htm) response.

## Usage

There are several ways to use `updateDataConnector`. For example, you can display a list of data connectors and update the connection properties, label, or description.

This example adds an update button to a page with data connectors. The page must contain form elements for the information required to update the connector, like the label. Updating a data connector displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { updateDataConnector } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class UpdateDataConnector extends LightningElement {
  @api dcId; // or fetch the ID of the data connector
  dataConnector = {
    label: "My SFDC Ext Connector",
    description: "My updated connection to another SFDC org",
  };

  update(event) {
    updateDataConnector({ connectorIdOrApiName: this.dcId, dataConnector: this.dataConnector })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Data Connector updated",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error updating data connector",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `updateDataConnector()` method.


```html
<template>
  <lightning-button
    label="Update"
    icon-name="utility:play"
    icon-position="right"
    onclick={Update}
  ></lightning-button>
</template>
```
