---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fe7d1630d15b00a236706d188525ae013e5c5fc39acb3906508dbe2ba7497e6
title: ScoreCard Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/apex/scorecard/apex-class-cgcloud-rtrreportresult-scorecard.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-class-cgcloud-rtrreportresult-scorecard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e02ed9b7b024510d836d5ed14f98d92e38e3343f6f08735186cf92a4f7144e3f
products:
  - Consumer Goods
---

# ScoreCard Class

Represents a Real Time Reporting (RTR) report scorecard component. This class extends the `ReportComponent` class.

## Namespace

[CGCloud](https://developer.salesforce.com/docs/industries/retail-api/apex-namespace-cgcloud.md)

## Usage

The `RTRReportResult.ScoreCard` class is accessible outside of the managed package.

## Example

Here’s an example of how to extract the ScoreCard data from the `RTRReportResult` object.


```apex
// Extract the ScoreCard from the result
// - The component name must match its 'uimapping' name
// - The result must be casted to the correct type.
cgcloud.RTRReportResult.ScoreCard scoreCard = (cgcloud.RTRReportResult.ScoreCard) 
    reportResult.getComponent('ScoreCard');
    
// Extract KPI data. We assume the specified KPI's are in the configured scorecard
Decimal kpiValue = scoreCard.getValue('ProPlanIncrVolume');

system.debug('Value: ' + kpiValue);
```

-   **[ScoreCard Methods](#scorecard-methods)**  


## ScoreCard Methods

The following are methods for `ScoreCard`.

-   **[getValue(String kpiName)](#getvaluestring-kpiname)**  


    Returns true if a record can be retrieved.


### getValue(String kpiName)

Returns true if a record can be retrieved.

#### Signature

`public RTRReportResult.ScoreCard getValue(String kpiName)`

#### Parameters

-   **_kpiName_**: Type:String. The name of the KPI from which the value is to returned. The key performance indicator (KPI) must be included in the scorecard.

#### Return Value

Type:Decimal

