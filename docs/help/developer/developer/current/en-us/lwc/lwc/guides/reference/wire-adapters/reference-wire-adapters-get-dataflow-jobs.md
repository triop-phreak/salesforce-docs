---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba3c146246265ae5b511375ed8e9b1a7bbdd0f282bd57a364cd0a2030e08f683
title: getDataflowJobs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-dataflow-jobs.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-dataflow-jobs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 359bf6a1cab99cc590e8123783d03a9cf26fc55948a2de9c2ea22db1130f19c9
products:
  - Salesforce Platform
---
# `getDataflowJobs`

Retrieves a collection of CRM Analytics dataflow jobs.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getDataflowJobs } from "lightning/analyticsWaveApi";

export default class GetDataflowJobs extends LightningElement {
  @wire(getDataflowJobs, {
    licenseType: "EinsteinAnalytics",
    status: "Success",
  })
  onGetDataflowJobs({ data, error }) {
    if (error) {
      console.log("getDataflowJobs ERROR:", error);
    } else if (data) {
      console.log("getDataflowJobs RESPONSE:", data.dataflowJobs);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataflowjobs
```

`getDataflowJobs` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataflowjobs.htm).

## Parameters

These parameters are optional.

| Parameter Name  | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                               |
| --------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dataflowId`    | String   | Filters the collection to only contain dataflow jobs tied to this specific dataflow. The ID must start with '02K'.                                                                                                                                                                                                                                                                                        |
| `jobTypes`      | String[] | Filters the collection to only contain dataflow jobs with a specific job type. Possible values include: <ul><li>`DataCloudRecipe`</li><li>`DataSync`</li><li>`FileUpload`</li><li>`Internal`</li><li>`Orchestrated`</li><li>`Recipe`</li><li>`Recipe_V3`</li><li>`Report`</li><li>`Restore`</li><li>`User`</li></ul>                                                                                      |
| `licenseType`   | String   | The response includes CRM Analytics assets with this license type. Possible values include: <ul><li>`Cdp (Data Cloud)`</li><li>`DataPipelinesQuery` (Data Pipelines Query)</li><li>`EinsteinAnalytics` (CRM Analytics)</li><li>`IntelligentApps` (Intelligent Apps)</li><li>`MulesoftDataPath` (Mulesoft Data Path)</li><li>`Sonic` (Salesforce Data Pipelines)</li></ul> Default is `EinsteinAnalytics`. |
| `page`          | String   | Generated token that indicates the view of dataflow jobs to be returned.                                                                                                                                                                                                                                                                                                                                  |
| `pageSize`      | Integer  | Number of items to be returned in a single page. Minimum is 1, maximum is 200, and the default is 25.                                                                                                                                                                                                                                                                                                     |
| `q`             | String   | Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. Special characters are automatically removed.                                                                                                                                                                                                                         |
| `startedAfter`  | String   | Filters the collection to only contain dataflow jobs started after the specified date and time (in Epoch seconds in UTC).                                                                                                                                                                                                                                                                                 |
| `startedBefore` | String   | Filters the collection to only contain dataflow jobs started before the specified date and time (in Epoch seconds in UTC).                                                                                                                                                                                                                                                                                |
| `status`        | String   | Filters the collection to only contain dataflow jobs with a specific runtime status. Possible values include: <ul><li>`Cancelled`</li><li>`Failure`</li><li>`Preprocessing`</li><li>`Queued`</li><li>`Running`</li><li>`Success`</li><li>`Warning`</li></ul>                                                                                                                                              |

**note:** If a `page` or `pageSize` parameter isn’t provided, the response includes only the dataflow jobs run in the last 7 days. To see jobs older than 7 days, provide a `page` or `pageSize` parameter.

## Returns

- `data`—[Dataflow Job Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataflow_job_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
