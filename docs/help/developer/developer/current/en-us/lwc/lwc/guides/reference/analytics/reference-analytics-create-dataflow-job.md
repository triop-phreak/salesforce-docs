---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c0f9c3d0f04c2b84a4a88c9b7f93fc806d6c51df8b209fe327512d81f6dd1b1
title: createDataflowJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-create-dataflow-job.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-create-dataflow-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c80009cf9f05d382ca6433a3250b17d2140a95d3faf20a7d11c2c2c7124e838
products:
  - Salesforce Platform
---
# `createDataflowJob`

Creates a CRM Analytics dataflow job, which is the equivalent of clicking **Run Now** for a data prep recipe, a data sync, or a dataflow in the CRM Analytics Data Manager UI. For more information on the different IDs that are used to start a job, see [Run, Schedule, and Sync CRM Analytics Data with REST APIs](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_run_schedule_sync_data.htm).

## Syntax

```javascript
import { createDataflowJob } from 'lightning/analyticsWaveApi';
createDataflowJob({ dataflowJob: { DATAFLOWID: string, COMMAND: string } }): Promise<DataflowJob>
```

## CRM Analytics API Resource

```html
POST /wave/dataflowjobs
```

`createDataflowJob` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataflowjobs.htm).

## Parameters

| Parameter Name | Type   | Description                                                                                                    | Required?                                  |
| -------------- | ------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `dataflowId`   | String | The dataflow, data prep recipe, or data sync ID for the job.                                                   | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `command`      | String | The job command to execute. Must be `start` to create a dataflow job. <ul><li>`start`</li><li>`stop`</li></ul> | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

A Promise object that resolves with the [Dataflow Job](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataflow_job.htm) response.

## Usage

There are several ways to use `createDataflowJob`. For example, you can display a list of recipes and enable start on each recipe on the list.

This example adds a start button to a page with recipes. Starting a recipe displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { createDataflowJob } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class CreateDataflowJob extends LightningElement {
  @api dfId; // or fetch the dataflowId of the data prep recipe
  command = "start";

  start(event) {
    createDataflowJob({
      dataflowJob: { dataflowId: this.dfId, command: this.command },
    })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Recipe Started",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error starting recipe",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `createDataflowJob()` method.


```html
<template>
  <lightning-button
    label="Start"
    icon-name="utility:play"
    icon-position="right"
    onclick={start}
  ></lightning-button>
</template>
```
