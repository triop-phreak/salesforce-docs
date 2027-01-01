---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 17f7a5e76fe377049e2791165f826607b7ce6862691b903f4d1779518914f1e9
title: ConnectApi.CdpCalculatedInsightOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_calculated_insight.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_calculated_insight.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fe48d30618e86c7d7c09db11f3522c871f08a8fe38f7f0fe10fe6a6a93e5d0e
description: Calculated insight.
---
# ConnectApi.CdpCalculatedInsightOutput

Calculated insight.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| apiName | String | API name of the calculated insight. | 57.0 |
| calculatedInsight​Status | String | Status of the calculated insight. | 57.0 |
| creationType | String | Creation type of the calculated insight. | 57.0 |
| dataSpace | String | Data space of the calculated insight. | 57.0 |
| definitionStatus | String | Definition status of the calculated insight. | 57.0 |
| definitionType | String | Definition type of the calculated insight. | 57.0 |
| description | String | Description of the calculated insight. | 57.0 |
| dimensions | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CdpCalculated​InsightDimension](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_calculated_insight_dimension.htm "Calculated insight dimension.")\> | Dimensions of the calculated insight. | 57.0 |
| displayName | String | Display name of the calculated insight. | 57.0 |
| expression | String | Expression of the calculated insight. | 57.0 |
| isEnabled | Boolean | Specifies whether the calculated insight is enabled (true) or not (false). | 57.0 |
| lastCalcInsight​StatusDateTime | String | Last calculated insight status date and time. | 57.0 |
| lastCalcInsight​StatusErrorCode | String | Last calculated insight status error code. | 57.0 |
| lastRunDateTime | String | Last run date and time of the calculated insight. | 57.0 |
| lastRunStatus | String | Last run status of the calculated insight. | 57.0 |
| lastRunStatus​DateTime | String | Last run status date and time of the calculated insight. | 57.0 |
| lastRunStatus​ErrorCode | String | Last run status error code of the calculated insight. | 57.0 |
| measures | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CdpCalculated​InsightMeasure](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_calculated_insight_measure.htm "Calculated insight measure.")\> | Measures of the calculated insight. | 57.0 |

#### See Also

- [ConnectApi.CdpCalculatedInsightPageData](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_calculated_insight_collection_data.htm "Calculated insight collection data.")