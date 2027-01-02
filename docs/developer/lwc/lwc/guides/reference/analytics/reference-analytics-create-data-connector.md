---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 858c3a32f1b52943e496285d189f6ab15d071c59c68f2d7a109d3deccb76272b
title: createDataConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-create-data-connector.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-create-data-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e15c2ddf91dd3f986ce9df306aade14cde8bb2b82f28c15ee90f70921116bd72
products:
  - Salesforce Platform
---
# `createDataConnector`

Creates an instance of a prebuilt CRM Analytics connector to connect to data in your Salesforce orgs, apps, data warehouses, and database services.

## Syntax

```javascript
import { createDataConnector } from 'lightning/analyticsWaveApi';
createDataConnector( dataConnector : DataConnectorInput ): Promise<DataConnector>
```

## CRM Analytics API Resource

```html
POST /wave/dataConnectors
```

`createDataConnector` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectors.htm).

## Parameters

| Parameter Name  | Type   | Description                                                                                                                                                                                                    | Required?                                  |
| --------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `dataConnector` | Object | The data connector instance to create. Use a [Data Connector Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_data_connector_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

A Promise object that resolves with the [Data Connector](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_data_connector.htm) response.

## Usage

Use `createDataConnector` to create an instance of a prebuilt CRM Analytics connector. For example, create a connector to another Salesforce org to pull in Account data.

This example adds a create button to a page. The page must contain form elements for the information required to create the connector, like the properties. Creating a data connector displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from 'lwc';
import { createDataConnector } from 'lightning/analyticsWaveApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CreateDataConnector extends LightningElement {
  dataConnector = {
    "name" : "mySFDCExt",
    "label" : "My SFDC External Connector",
    "description" : "My connection to another SFDC org",
    "connectionProperties" : [
      { "name" : "Password", "value" : "*******" },
      { "name" : "Service_URL", "value" : "https://MyDomainName.my.salesforce.com/services/Soap/u/53.0" },
      { "name" : "Username", "value" : "user@yourSFDCorg.com" },
      { "name" : "APIType", "value" : "BULKV2" }
    ],
    "connectorType" : "SalesforceExternal",
    "connectorHandler" : "Legacy"
  };

  create(event) {
      createDataConnector({ dataConnector : this.dataConnector } })
        .then(() => {
          this.dispatchEvent(
              new ShowToastEvent({
                title: 'Success',
                message: 'Data Connector Created',
                variant: 'success'
              })
          );
        })
        .catch(error => {
          this.dispatchEvent(
              new ShowToastEvent({
                title: 'Error creating data connector',
                message: error.body.message,
                variant: 'error'
              })
          );
      });
  }
}
```

This button calls the `createDataConnector()` method.


```html
<template>
  <lightning-button
    label="Create"
    icon-name="utility:play"
    icon-position="right"
    onclick={create}
  ></lightning-button>
</template>
```
