---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f800d9db122847ef6e9002ead60759e7eb6079151fcbe01a05b2a4d26ce263f9
title: Account Weekly Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_json_described_acc_weekly_rep.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_json_described_acc_weekly_rep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4f09d9751724580577e7feecfa88ff4656cbb3eb6fc4a3b7f3b510ab8b11909
description: You can use this JSON structure for configuring an Account Weekly report. This JSON contains the details to include a chart in the report.
products:
  - Consumer Goods
release: "264"
---
# Account Weekly Report

You can use this JSON structure for configuring an Account Weekly report. This JSON contains the details to include a chart in the report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

For configuring weekly reports, you need to configure following:

- Use datasource, 'AccountWeeklyMeasures'.
- Introduce a periodweek filter. periodmonth filter is incompatible with weekly reports.
- Adjust your time dimension and aggregation in time dimension. For weekly reports only Week, Total level are supported.

```
{
"datasources": [
{
"name": "AccountWeeklyMeasures"
}
],
"attributes": {
"productdimension": [
{
"name": "category",
"label": "Category"
},
{
"name": "subcategory",
"label": "Sub Category"
},
{
"name": "brand",
"label": "Brand"
},
{
"name": "product",
"label": "Product"
}
],
"timedimension": [
{
"name": "Total"
},
{
"name": "Year"
},
{
"name": "Week"
}
],
"kpidimension": [
{
"name": "Volume Analysis",
"type": "filter",
"measures": [
{
"name": "APEffectiveBase",
"label": "Planned Base"
},
{
"name": "RTRPlanIncrVolume",
"label": "Planned Incr. Volume"
},
{
"name": "RTRAPPlanTotalVolume",
"label": "Planned Total Volume"
},
{
"name": "APLETotalVolumeResult",
"label": "LE Total Volume"
},
{
"name": "APActualizedTotalVolume",
"label": "Actual Total Volume"
}
]
},
{
"name": "Spend Analysis",
"type": "filter",
"measures": [
{
"name": "RTRAPPlanNonPromoSpend",
"label": "Planned Non Promo Spend"
},
{
"name": "RTRAPPlanFixProSpend",
"label": "Planned Fixed Spend"
},
{
"name": "ProPlanVarPromoSpend",
"label": "Planned Variable Spend"
},
{
"name": "RTRAPPlanTotalProSpend",
"label": "Planned Total Promo Spend"
},
{
"name": "APLENPSResult",
"label": "LE Non Promo Spend"
},
{
"name": "APLETotalPromoSpendResult",
"label": "LE Total Promo Spend"
},
{
"name": "APActualNonPromoSpend",
"label": "Actual Non Promo Spend"
},
{
"name": "APActualTotalPromoSpend",
"label": "Actual Total Promo Spend"
}
]
},
{
"name": "Latest Estimate",
"type": "filter",
"measures": [
{
"name": "APLETotalVolumeResult",
"label": "LE Volume"
},
{
"name": "APLEGrossRevResult",
"label": "LE Gross Revenue"
},
{
"name": "APLENPSResult",
"label": "LE Non Promo Spend"
},
{
"name": "APLETotalPromoSpendResult",
"label": "LE Promo Spend"
},
{
"name": "APLENetRevResult",
"label": "LE Net Revenue"
},
{
"name": "APLETotalProfitResult",
"label": "LE Gross Profit"
},
{
"name": "RTRAPLEProfitMargin",
"label": "LE Profit Margin"
},
{
"name": "RTRAPLEROI",
"label": "LE ROI"
}
]
},
{
"name": "Target Analysis",
"type": "filter",
"measures": [
{
"name": "APTargetVolume",
"label": "Target Volume"
},
{
"name": "APTargetRevenue",
"label": "Target Revenue"
}
]
},
{
"name": "ScoreCard1",
"type": "scorecard",
"measures": [
{
"name": "RTRAPPlanTotalVolume",
"label": "Planned Volume"
},
{
"name": "RTRAPPlanGrossRev",
"label": "Planned Gross Revenue"
},
{
"name": "RTRAPPlanNonPromoSpend",
"label": "Planned Non Promo Spend"
},
{
"name": "RTRAPPlanTotalProSpend",
"label": "Planned Spend"
},
{
"name": "RTRAPPlanNetRevenue",
"label": "Planned Net Revenue"
},
{
"name": "RTRAPPlanGrossProfit",
"label": "Planned Gross Profit"
},
{
"name": "RTRAPPlanProfitMargin",
"label": "Planned Profit Margin"
},
{
"name": "RTRAPPlanROI",
"label": "Planned ROI"
},
{
"name": "APLETotalVolumeResult",
"label": "LE Volume"
},
{
"name": "APLEGrossRevResult",
"label": "LE Gross Revenue"
},
{
"name": "APLENPSResult",
"label": "LE Non Promo Spend"
},
{
"name": "APLETotalPromoSpendResult",
"label": "LE Promo Spend"
},
{
"name": "APLENetRevResult",
"label": "LE Net Revenue"
},
{
"name": "APLETotalProfitResult",
"label": "LE Gross Profit"
},
{
"name": "RTRAPLEProfitMargin",
"label": "LE Profit Margin"
},
{
"name": "RTRAPLEROI",
"label": "LE ROI"
},
{
"name": "APActualizedTotalVolume",
"label": "Actual Total Volume"
},
{
"name": "APActualGrossRevResult",
"label": "Actual Gross Revenue"
},
{
"name": "APActualNonPromoSpend",
"label": "Actual Non Promo Spend"
},
{
"name": "APActualTotalPromoSpend",
"label": "Actual Total Promo Spend"
},
{
"name": "APActualNetRevenue",
"label": "Actual Net Revenue"
},
{
"name": "APActualGrossProfit",
"label": "Actual Gross Profit"
},
{
"name": "RTRAPActualProfitMargin",
"label": "Actual Profit Margin"
},
{
"name": "RTRAPActualROI",
"label": "Actual ROI"
},
{
"name": "APPlanvsTargetVolume",
"label": "Plan vs Target Volume"
},
{
"name": "APLEVolumevsTargetResult",
"label": "LE Volume vs Target Result"
},
{
"name": "APTargetVolume",
"label": "APTargetVolume"
},
{
"name": "RTRAPPlanVsLYVolume",
"label": "RTRAPPlanVsLYVolume"
}
]
}
]
},
"filters": [
{
"label": "Period",
"type": "periodweek",
"name": "periodweek"
},
{
"type": "multiselect",
"name": "accountsfids",
"label": "Accounts",
"source": "PlanAccounts",
"required": true
},
{
"type": "multiselect",
"label": "Categories",
"level": "category",
"name": "productsfids",
"source": "Products",
"required": true
},
{
"type": "multiselect",
"label": "Promotion Template",
"name": "promo_templatesfid",
"source": "PromotionTemplate",
"required": true
},
{
"type": "multiselect",
"name": "promo_phase",
"label": "Promotion Phase",
"source": "PromotionPhase",
"defaultValue": [
"Planning"
]
},
{
"type": "singleselect",
"name": "productlevel",
"label": "Lowest Product Level",
"source": "ProductDimension"
},
{
"type": "singleselect",
"name": "kpigroup",
"label": "KPI Set",
"source": "KPIGroup"
}
],
"uimapping": {
"Gauge1": {
"KPIGroup": "ScoreCard1",
"value": "RTRAPPlanTotalVolume",
"minValue": 0,
"maxValue": "APTargetVolume",
"distributiontype": "equal",
"distributionvalue": 10
},
"Gauge2": {
"KPIGroup": "ScoreCard1",
"value": "APLETotalVolumeResult",
"minValue": 0,
"maxValue": "APTargetVolume",
"distributiontype": "equal",
"distributionvalue": 10
},
"Gauge3": {
"KPIGroup": "ScoreCard1",
"value": "RTRAPPlanVsLYVolume",
"minValue": -50,
"maxValue": 50,
"distributiontype": "equal",
"distributionvalue": 5
},
"Gauge4": {
"KPIGroup": "ScoreCard1",
"value": "RTRAPPlanProfitMargin",
"minValue": 0,
"maxValue": 75,
"distributiontype": "equal",
"distributionvalue": 10
},
"Gauge5": {
"KPIGroup": "ScoreCard1",
"value": "RTRAPLEProfitMargin",
"minValue": 0,
"maxValue": 75,
"distributiontype": "equal",
"distributionvalue": 5
},
"Gauge6": {
"KPIGroup": "ScoreCard1",
"value": "RTRAPLEROI",
"minValue": 0,
"maxValue": 100,
"distributiontype": "equal",
"distributionvalue": 5
},
"FlatList": {
"rowdims": [
"productdimension",
"kpidimension"
],
"coldims": [
"timedimension"
],
"grouping": {
"rows": [
[
"category",
"subcategory",
"brand"
]
],
"cols": [
[
"Total"
],
[
"Week"
]
]
},
"layout": {
"configuration": [
{
"rowtypefilter": [
0,
1,
2,
3,
4,
5
],
"columns": [
{
"label": [
"Product"
],
"values": [
"productdimension.category",
"productdimension.subcategory",
"productdimension.brand",
"productdimension.id"
],
"format": [
"string",
"string",
"string",
"string"
],
"style": {
"width": "200px"
},
"mode": "hierarchy",
"fixed": true,
"coltype": "attribute"
},
{
"label": [
"Measure"
],
"values": [
"kpidimension"
],
"format": [
"string"
],
"style": {
"width": "200px"
},
"mode": "value",
"fixed": true,
"coltype": "attribute"
},
{
"format": [
"number"
],
"style": {
"width": "120px"
},
"mode": "value",
"fixed": false,
"coltype": "value"
}
]
}
],
"rowstyles": {
"group1": {
"bgColor": "lightgrey",
"fontStyle": "400"
},
"group2": {
"bgColor": "darkgrey",
"fontStyle": "600"
},
"group3": {
"bgColor": "grey",
"fontColor": "white",
"fontStyle": "600"
}
}
}
}
}
}
```