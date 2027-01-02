---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 884b1ba623942ceaf39e2ad458bec406edaefa64cea05e56e064a8565627bba2
title: Flexible Hierarchy Configuration Summary Rollup Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-configuration-summary-rollup.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-summary-rollup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7300ad611bf39f5b1f27098bfdf6cf534ddc34b0b6caefc6c515b1a028faf76f
products:
  - Financial Services
---

# Flexible Hierarchy Configuration Summary Rollup Details

Rollup metric definition from a flexible hierarchy configuration.

## JSON Example


```nolang
{
  "metricName": "Revenue",
  "metricDescription": "Rolled-up annual revenue",
  "nodeMeasureType": "Currency",
  "isPrimaryMetric": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isPrimaryMetric`|Boolean|Indicates whether the rollup metric is the primary metric (`true`) or not (`false`).|Big, 68.0|68.0|
|`metricDescription`|String|Description of the rollup metric. This value can be null.|Big, 68.0|68.0|
|`metricName`|String|Name of the rollup metric.|Big, 68.0|68.0|
|`nodeMeasureType`|String|Type of the rollup metric. The value is one of the picklist values of the `NodeMeasureType` field on the FlexHierNodeSummary object.|Big, 68.0|68.0|

