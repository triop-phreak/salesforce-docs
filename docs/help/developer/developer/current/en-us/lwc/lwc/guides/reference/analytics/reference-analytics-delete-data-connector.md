---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a40b69467c1fe9ea730d0b75623a193b551a28acb734a8a631bc579f9f7695dc
title: deleteDataConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-delete-data-connector.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-delete-data-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb4952824fddc2af880d38acf82904e9908d8411bbd716d1e02d0ce74158098e
products:
  - Salesforce Platform
---
# `deleteDataConnector`

Deletes a specific CRM Analytics data connector by ID or developer name.

## Syntax

```javascript
import { deleteDataConnector } from 'lightning/analyticsWaveApi';
deleteDataConnector({ connectorIdOrApiName: string }): Promise<void>
```

## CRM Analytics API Resource

```html
DELETE /wave/dataConnectors/${connectorIdOrApiName}
```

`deleteDataConnector` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectors_connectorid.htm).

## Parameters

| Parameter Name         | Type   | Description                                | Required?                                  |
| ---------------------- | ------ | ------------------------------------------ | ------------------------------------------ |
| `connectorIdOrApiName` | String | The ID or developer name of the connector. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

The return type is `void`.

## Usage

There are several ways to use `deleteDataConnector`. For example, you can display a list of connectors and enable delete on each connector on the list.

This example adds a delete button to a page with data connectors. Deleting a connector displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { deleteDataConnector } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class DeleteDataConnector extends LightningElement {
  @api idOrApiName; // or fetch the ID or developer name

  delete(event) {
    deleteDataConnector({ connectorIdOrApiName: this.idOrApiName })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Connector Deleted",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error deleting connector",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `deleteDataConnector()` method.


```html
<template>
  <lightning-button
    label="Delete"
    icon-name="utility:delete"
    icon-position="right"
    onclick={delete}
  >
  </lightning-button>
</template>
```
