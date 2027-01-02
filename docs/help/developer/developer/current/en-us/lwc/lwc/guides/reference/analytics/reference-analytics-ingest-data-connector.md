---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 163d62f1ca8255295b46e37c75dceb0b842cca94ba0438de9e92927f7fd8f0e1
title: ingestDataConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-ingest-data-connector.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-ingest-data-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54b74d6822c7a81c1a8bb2675017daf26b074cc98580601cb6116d4de600c108
products:
  - Salesforce Platform
---
# `ingestDataConnector`

Triggers the CRM Analytics data connector to run a data sync. This call is the equivalent of clicking **Run Now** in the CRM Analytics Data Manager UI.

## Syntax

```javascript
import { ingestDataConnector } from 'lightning/analyticsWaveApi';
ingestDataConnector({ connectorIdOrApiName: string }): Promise<RestoreDatasetVersion>
```

## CRM Analytics API Resource

```html
POST /wave/dataConnectors/${connectorIdOrApiName}/ingest
```

`ingestDataConnector` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectors_connectorid_ingest.htm).

## Parameters

This parameter is optional.

| Parameter Name         | Type   | Description                                     |
| ---------------------- | ------ | ----------------------------------------------- |
| `connectorIdOrApiName` | String | The ID or developer name of the data connector. |

## Returns

A Promise object that resolves with the [Restore Dataset Version](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_restore_dataset_version.htm) response.

## Usage

Use `ingestDataConnector` to trigger a data sync for a CRM Analytics connector. For example, you can display a list of data connectors and enable data sync for each connector on the list. Running a data connector displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from 'lwc';
import { ingestDataConnector } from 'lightning/analyticsWaveApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class IngestDataConnector extends LightningElement {
  @api idOrApiName;

  ingest(event) {
    ingestDataConnector({ connectorIdOrApiName : this.idOrApiName } })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: 'Success',
            message: 'Data Connector Ingested',
            variant: 'success'
          })
        );
      })
    .catch(error => {
      this.dispatchEvent(
        new ShowToastEvent({
          title: 'Error ingesting data connector',
          message: error.body.message,
          variant: 'error'
        })
      );
    });
  }
}

```

This button calls the `ingestDataConnector()` method.


```html
<template>
  <lightning-button
    label="Ingest"
    icon-name="utility:play"
    icon-position="right"
    onclick={ingest}
  ></lightning-button>
</template>
```
