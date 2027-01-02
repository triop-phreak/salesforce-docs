---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92254e3f9e370ed0e2fa06bfeb969e79ad9cafbe85eabc6452ca632f2686c38a
title: getDatasets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-datasets.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-datasets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cef894112c8c9048e45675b4e32a1182330ded8215700e38d15789c71ef5dcb
products:
  - Salesforce Platform
---
# `getDatasets`

Retrieves a collection of CRM Analytics datasets.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getDatasets } from "lightning/analyticsWaveApi";

export default class GetDatasets extends LightningElement {
  @wire(getDatasets, {
    datasetTypes: ["Default", "Live"],
    licenseType: "EinsteinAnalytics",
  })
  onGetDatasets({ data, error }) {
    if (error) {
      console.log("getDatasets ERROR:", error);
    } else if (data) {
      console.log("getDatasets RESPONSE:", data.datasets);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/datasets
```

`getDatasets` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_datasets.htm).

## Parameters

These parameters are optional.

| Parameter Name          | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `createdAfter`          | String   | Filter the collection to include only datasets created after a specific timestamp.                                                                                                                                                                                                                                                                                                                |
| `createdBefore`         | String   | Filter the collection to include only datasets created before a specific timestamp.                                                                                                                                                                                                                                                                                                               |
| `datasetTypes`          | String[] | Filters the collection to include only datasets of one or more of the specified types: <ul><li>`Default`</li><li>`Live`</li><li>`StagedData`</li><li>`Trended`</li></ul>                                                                                                                                                                                                                          |
| `folderId`              | String   | Filters the collection to only contain datasets for the specified folder. The ID can be the requesting user's ID for datasets in the user's private folder.                                                                                                                                                                                                                                       |
| `hasCurrentOnly`        | Boolean  | Filters the collection of datasets to include only those datasets that have a current version. The default is `false`.                                                                                                                                                                                                                                                                            |
| `ids`                   | String[] | Filter the collection to include only datasets with the specified IDs.                                                                                                                                                                                                                                                                                                                            |
| `includeCurrentVersion` | Boolean  | Includes the current dataset version metadata in the collection. The default is `false`.                                                                                                                                                                                                                                                                                                          |
| `lastQueriedAfter`      | String   | Filter the collection to include only datasets last queried after a specific timestamp.                                                                                                                                                                                                                                                                                                           |
| `lastQueriedBefore`     | String   | Filter the collection to include only datasets last queried before a specific timestamp.                                                                                                                                                                                                                                                                                                          |
| `licenseType`           | String   | The response includes datasets with this license type. Possible values include: <ul><li>`Cdp` (Data Cloud)</li><li>`DataPipelinesQuery` (Data Pipelines Query)</li><li>`EinsteinAnalytics` (CRM Analytics)</li><li>`IntelligentApps` (Intelligent Apps)</li><li>`MulesoftDataPath` (Mulesoft Data Path)</li><li>`Sonic` (Salesforce Data Pipelines)</li></ul> The default is `EinsteinAnalytics`. |
| `order`                 | String   | Ordering to apply to the collection results: <ul><li>`Ascending`</li><li>`Descending`</li></ul>                                                                                                                                                                                                                                                                                                   |
| `page`                  | String   | Generated token that indicates the view of datasets to be returned.                                                                                                                                                                                                                                                                                                                               |
| `pageSize`              | Integer  | Number of items to be returned in a single page. Minimum is 1, maximum is 200, and the default is 25.                                                                                                                                                                                                                                                                                             |
| `q`                     | String   | Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. Special characters are automatically removed.                                                                                                                                                                                                                 |
| `scope`                 | String   | Scope type to apply to the collection results: <ul><li>`CreatedByMe`</li><li>`Mru` (Most Recently Used)</li><li>`SharedWithMe`</li></ul>                                                                                                                                                                                                                                                          |
| `sort`                  | String   | Sort order to apply to the collection results: <ul><li>`ConnectionName`</li><li>`CreatedBy`</li><li>`CreatedDate`</li><li>`LastModified`</li><li>`LastQueried`</li><li>`LastRefreshed`</li><li>`Mru` (Most Recently Used, last viewed date)</li><li>`Name`</li><li>`TotalRows`</li></ul>                                                                                                          |
| `supportsNewDates`      | Boolean  | Indicates whether to include only datasets that support new dates in the collection (`true`) or not (`false`). The default is `false`.                                                                                                                                                                                                                                                            |
| `typeOfDataflow`        | String   | Filter the collection to include only datasets with the specified type of dataflow.                                                                                                                                                                                                                                                                                                               |

## Returns

- `data`—[Dataset Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataset_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
