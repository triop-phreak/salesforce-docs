---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d930dd3fc3584f92cbe8fe58c9eab4ab9d43eba7476e853f6fc3e686da1d2fd
title: getDataflowJobNodes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-dataflow-job-nodes.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-dataflow-job-nodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 468d8396ca9284c3a3e0b97e6485377b3271239f52ed73736b680a0be184bb06
products:
  - Salesforce Platform
---
# `getDataflowJobNodes`

Retrieves a collection of CRM Analytics dataflow job nodes.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDataflowJobNodes } from "lightning/analyticsWaveApi";

export default class GetDataflowJobNodes extends LightningElement {
  @api jobId; // or fetch the ID
  @wire(getDataflowJobNodes, {
    dataflowJobId: "$jobId",
  })
  onGetDataflowJobNodes({ data, error }) {
    if (error) {
      console.log(`getDataflowJobNodes(${jobId}) ERROR:`, error);
    } else if (data) {
      console.log(`getDataflowJobNodes(${jobId}) RESPONSE:`, data.nodes);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataflowjobs/${dataflowjobId}/nodes
```

`getDataflowJobNodes` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataflowjobs_nodes.htm).

## Parameters

| Parameter Name  | Type   | Description                 | Required?                                  |
| --------------- | ------ | --------------------------- | ------------------------------------------ |
| `dataflowjobId` | String | The ID of the dataflow job. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Dataflow Job Node Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataflow_job_node_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
