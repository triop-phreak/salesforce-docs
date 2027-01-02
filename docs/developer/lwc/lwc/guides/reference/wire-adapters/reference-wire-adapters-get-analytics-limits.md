---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f385d2e03474e6620884327ab5ddcd2550b3b1f29abcb529330d51c9ae73dfb
title: getAnalyticsLimits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-analytics-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-analytics-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 356ae3c94690644ac6387ce860baa6e9efc63dd7ad43ceb08b7306796914cfd5
products:
  - Salesforce Platform
---
# `getAnalyticsLimits`

Retrieves the Analytics limits for CRM Analytics.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getAnalyticsLimits } from "lightning/analyticsWaveApi";

export default class GetAnalyticsLimits extends LightningElement {
  @wire(getAnalyticsLimits, {
    licenseType: "EinsteinAnalytics",
    types: ["Dataset​Queries"],
  })
  onGetAnalyticsLimits({ data, error }) {
    if (error) {
      console.log("getAnaltyicsLimits ERROR:", error);
    } else if (data) {
      console.log("getAnaltyicsLimits RESPONSE:", data.limits);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/limits
```

`getAnalyticsLimits` uses thisMeet [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_limits.htm).

## Parameters

These parameters are optional.

| Parameter Name | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `licenseType`  | String | The response includes CRM Analytics assets with this license type. The default is `EinsteinAnalytics.` <ul><li>`Cdp` (Data Cloud)</li><li>`DataPipelinesQuery` (Data Pipelines Query)</li><li>`EinsteinAnalytics` (CRM Analytics)</li><li>`IntelligentApps` (Intelligent Apps)</li><li>`MulesoftDataPath` (Mulesoft Data Path)</li><li>`Sonic` (Salesforce Data Pipelines)</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `types`        | Array  | The types of limits used in CRM Analytics. Valid values are: <ul><li>`BatchTransformationHours`—Maximum dataflow runtime per month.</li><li>`DatasetQueries`—Maximum queries.</li><li>`DatasetRowCount`—Maximum rows of all datasets combined.</li><li>`MaxDailyRowsHighOutputCon`—Maximum rows for all high volume tier output connectors per rolling 24-hour period.</li><li>`MaxDailySizeHighOutputCon`—Maximum data size for all high volume tier output connectors per rolling 24-hour period.</li><li>`MaxDailyRowsMedOutputCon`—Maximum rows for all medium volume tier output connectors per rolling 24-hour period.</li><li>`MaxDailySizeMedOutputCon`—Maximum data size for all medium volume tier output connectors per rolling 24-hour period.</li><li>`MaxDailyRowsLowOutputCon`—Maximum rows for all low volume tier output connectors per rolling 24-hour period.</li><li>`MaxDailySizeLowOutputCon`—Maximum data size for all low volume tier output connectors per rolling 24-hour period.</li><li>`OutputLocalConnectorVolume`—Maximum cumulative bytes of data files written to Salesforce in a rolling 24-hour period.</li></ul> |

## Returns

- `data`—[Wave Analytics Limit Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_wave_analytics_limit_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
