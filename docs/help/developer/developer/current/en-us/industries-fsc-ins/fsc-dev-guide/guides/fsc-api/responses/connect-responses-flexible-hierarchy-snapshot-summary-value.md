---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a0904e4c53168a91eb25b3f03101a02dca52e1c96af2a1b17dd655e5aa46e92
title: Flexible Hierarchy Snapshot Rollup Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot-summary-value.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-summary-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab17bf617182bb77827d66dd54e480a444078fa967461fb0e8b80ac39fb9a19e
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Rollup Details

Materialized rollup metric captured on a snapshot node at the time the snapshot was taken.

## JSON Example


```nolang
{
  "metric": "Revenue",
  "metricLabel": "Revenue",
  "measureUnit": "currency",
  "isoCode": "USD",
  "nodeContribution": 1000000.0,
  "childrenContribution": 2500000.0,
  "totalContribution": 3500000.0
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`childrenContribution`|Double|Aggregated value of all child nodes.|Big, 68.0|68.0|
|`isoCode`|String|ISO currency code for currency metrics.|Big, 68.0|68.0|
|`lastModifiedDate`|String|Last modified date of the metric at capture time.|Big, 68.0|68.0|
|`measureUnit`|String|Unit for the metric. Valid values are: `currency`, `number`, and `percent`.|Big, 68.0|68.0|
|`metric`|String|Type of the metric, corresponding to the node measure type.|Big, 68.0|68.0|
|`metricLabel`|String|Display label for the metric.|Big, 68.0|68.0|
|`nodeContribution`|Double|Individual value contributed by the node.|Big, 68.0|68.0|
|`totalContribution`|Double|Consolidated total of the node's contribution and its children's contribution.|Big, 68.0|68.0|

