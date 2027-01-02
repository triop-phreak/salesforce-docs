---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3af1b985437593767711415560c60000ab9f2c07c1e7ff17eebc9b47458b5651
title: getDataflowJobNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-dataflow-job-node.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-dataflow-job-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af0699f6d5458dc01884fd3f3b4af598ecae52e8d3c6ddc8a24ec3ce13758774
products:
  - Salesforce Platform
---
# `getDataflowJobNode`

Retrieves a specific CRM Analytics dataflow job node for a recipe or dataflow.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDataflowJobNode } from "lightning/analyticsWaveApi";

export default class GetDataflowJobNode extends LightningElement {
  @api jobId; // or fetch the ID
  @api djNodeId; // or fetch the ID
  @wire(getDataflowJobNode, {
    dataflowJobId: "$jobId",
    nodeId: "$djNodeId",
  })
  onGetDataflowJobNode({ data, error }) {
    if (error) {
      console.log(`getDataflowJobNode(${jobId}, ${djNodeId}) ERROR:`, error);
    } else if (data) {
      console.log(`getDataflowJobNode(${jobId}, ${djNodeId}) RESPONSE:`, data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataflowjobs/${dataflowjobId}/nodes/${nodeId}
```

`getDataflowJobNode` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataflowjobs_nodes_id.htm).

## Parameters

| Parameter Name  | Type   | Description                 | Required?                                  |
| --------------- | ------ | --------------------------- | ------------------------------------------ |
| `dataflowjobId` | String | The ID of the dataflow job. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `nodeId`        | String | The ID of the node.         | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Dataflow Job Node](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataflow_job_node.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
