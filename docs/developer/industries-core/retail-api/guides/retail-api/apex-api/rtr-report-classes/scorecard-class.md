---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 557c6c2bf601253327a6c30c60b18a3cf79403f32fc262e7dce7b0c65863a23d
title: RTRReportResult.ScoreCard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/scorecard-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/scorecard-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e1fce8537eb2470b6b1175173174c87d8555a18198294ba382ea79b6c1a4176
products:
  - Consumer Goods
---

# RTRReportResult.ScoreCard

This class represents an RTR Report UI ScoreCard component.

The `RTRReportResult.ScoreCard` class extends `RTRReportResult.ReportComponent`.

The supported modifiers are `global` and `virtual`.

## Namespace


```nolang
cgcloud
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|`Decimal getValue(String kpiName)`|Returns the value of the KPI parameter for the score card. If the KPI doesn’t exist, or isn’t part of the score card, it throws an exception.<br/>`kpiName`: String. The name of the KPI to return the value from.|60.0|

## Example Implementation

After the report is executed, extract the ScoreCard data from the `RTRReportResult` object.


```nolang
// Extract the ScoreCard from the result
// - The component name must match its 'uimapping' name
// - The result must be casted to the correct type.
cgcloud.RTRReportResult.ScoreCard scoreCard = (cgcloud.RTRReportResult.ScoreCard) reportResult.getComponent('ScoreCard');
    
// Extract KPI data. We assume the specified KPIs are in the configured ScoreCard
Decimal kpiValue = scoreCard.getValue('ProPlanIncrVolume');

system.debug('Value: ' + kpiValue);
```

