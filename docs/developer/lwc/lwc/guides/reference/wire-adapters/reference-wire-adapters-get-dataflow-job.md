---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a5021de968c3d5ce6778509745070bf85b8c98bc2d71a775deb84c3d32ad720
title: getDataflowJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-dataflow-job.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-dataflow-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3e693f0456b4f872d76fb17b4538e3ee0f63586d3bddd06dd131ab190918e3b
products:
  - Salesforce Platform
---
# `getDataflowJob`

Retrieves a specific CRM Analytics dataflow job.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDataflowJob } from "lightning/analyticsWaveApi";

export default class GetDataflowJob extends LightningElement {
  @api jobId; // or fetch the ID
  @wire(getDataflowJob, {
    dataflowJobId: "$jobId",
  })
  onGetDataflowJob({ data, error }) {
    if (error) {
      console.log(`getDataflowJob(${jobId}) ERROR:`, error);
    } else if (data) {
      console.log(`getDataflowJob(${jobId}) RESPONSE:`, data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataflowjobs/${dataflowjobId}
```

`getDataflowJob` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataflowjobs_id.htm).

## Parameters

| Parameter Name  | Type   | Description                 | Required?                                  |
| --------------- | ------ | --------------------------- | ------------------------------------------ |
| `dataflowjobid` | String | The ID of the dataflow job. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Dataflow Job](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataflow_job.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
