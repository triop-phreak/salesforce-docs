---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0978cebf418ce02984a9ddd110efb6bbbcb4d1bf4d462d4bcaecb0f602b58b55
title: updateDataflowJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-dataflow-job.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-dataflow-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70539207f2c9f62c416712ae6e852edd94c84c36ce6dc28899e5d7d9df4cca84
products:
  - Salesforce Platform
---
# `updateDataflowJob`

Updates a CRM Analytics dataflow job, which is the equivalent of clicking **Stop** for a data prep recipe, a data sync, or a dataflow in the Tableau CRM Data Manager UI.

## Syntax

```javascript
import { updateDataflowJob } from 'lightning/analyticsWaveApi';
updateDataflowJob({ dataflowjobId: string, dataflowJob: { command: string } }): Promise<DataflowJob>
```

## CRM Analytics API Resource

```html
PATCH /wave/dataflowjobs/${dataflowjobId}
```

`updateDataflowJob` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataflowjobs_id.htm).

## Parameters

| Parameter Name  | Type   | Description                                                                                                   | Required?                                  |
| --------------- | ------ | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `dataflowjobId` | String | The dataflow job ID.                                                                                          | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `command`       | String | The job command to execute. <ul><li>`start`</li><li>`stop`</li></ul> Must be `stop` to update a dataflow job. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Dataflow Job](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataflow_job.htm) response.

## Usage

There are several ways to use `updateDataflowJob`. For example, you can display a list of dataflow jobs and enable stop on each queued or running recipe on the list.

This example adds a stop button to a page with recipes. Stopping a recipe displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from 'lwc';
import { updateDataflowJob } from 'lightning/analyticsWaveApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class UpdateDataflowJob extends LightningElement {
  @api dfjobId; // or fetch the ID of the dataflow job
  command = 'start';

  stop(event) {
    updateDataflowJob({ dataflowjobId: this.dfjobId, dataflowJob: { this.command } })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: 'Success',
            message: 'Recipe job stopped',
             variant: 'success'
                    })
          );
        })
        .catch(error => {
          this.dispatchEvent(
            new ShowToastEvent({
              title: 'Error stopping recipe job',
              message: error.body.message,
              variant: 'error'
            })
          );
        });
  }
}

```

This button calls the `updateDataflowJob()` method.


```html
<template>
  <lightning-button
    label="Stop"
    icon-name="utility:stop"
    icon-position="right"
    onclick={stop}
  ></lightning-button>
</template>
```
