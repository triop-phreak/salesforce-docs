---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6205e8bb52dcdf4f4dfab2cfb8fff03195aba8c5b4d06f99a44f22cfed6fb2c7
title: updateSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-schedule.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-schedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd9e7645d6fa144ac08e9494ed817a5c0ea5add56c29f696e6bd1533c9ec9382
products:
  - Salesforce Platform
---
# `updateSchedule`

Updates the schedule for a CRM Analytics data prep recipe, data sync, or dataflow.

## Syntax

```javascript
import { updateSchedule } from 'lightning/analyticsWaveApi';
updateSchedule({ schedule: { assetId: string, schedule: ScheduleInput } }): Promise<Schedule>
```

## CRM Analytics API Resource

```html
PUT /wave/asset/${assetId}/schedule
```

`updateSchedule` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_schedule.htm).

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                                                                                                                                                               | Required?                                  |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `assetId`      | String | The ID of the dataflow, recipe, or data sync.                                                                                                                                                                                                                                                                             | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `schedule`     | Object | The schedule to create or update for the dataflow, recipe, or data sync. Use a [Schedule Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_schedule_input.htm). Schedules are hourly, daily, weekly, monthly (relative), monthly (specific), and event based. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Schedule](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_schedule.htm) response.

## Usage

There are several ways to use `updateSchedule`. For example, you can display a list of recipes or dataflows and allow the user to update the scheduled run time.

This example adds a schedule button to a page with recipes. Setting the schedule for a recipe displays a toast message using the `lightning/platformShowToastEvent` module. Note that you should include a UI to enable a user to pick the schedule type and attributes. This example assumes an hourly schedule.

```javascript
import { LightningElement, api } from "lwc";
import { updateSchedule } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class UpdateSchedule extends LightningElement {
  @api assetId; // or fetch the ID of the asset
  hourlySchedule = {
    daysOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    lastHour: 20,
    hourlyInterval: 3,
    time: {
      hour: 2,
      minute: 30,
      timeZone: "America/Los_Angeles",
    },
    frequency: "hourly",
  };

  schedule(event) {
    updateSchedule({ assetId: this.id, schedule: this.hourlySchedule })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Schedule updated",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error updating schedule",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `updateSchedule()` method.


```html
<template>
  <lightning-button
    label="Schedule"
    icon-name="utility:date_time"
    icon-position="right"
    onclick={schedule}
  ></lightning-button>
</template>
```
