---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c61f21610e94845af75a154ca841660209190008f51ca672528d5d255120029d
title: Account Category Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_json_described_acc_category_rep.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_json_described_acc_category_rep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27a5dc250c1f563698419b14031b9249a714a8aaab89d45309a3b5ca701f1d2d
description: You can use this JSON structure for configuring an Account Category report. This JSON contains the details to include a chart in the report.
products:
  - Consumer Goods
release: "264"
---
# Account Category Report

You can use this JSON structure for configuring an Account Category report. This JSON contains the details to include a chart in the report.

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

```
{
"datasources": [
{
"name": "AccountMonthlyMeasures"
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
}
],
"kpidimension": [
{
"measures": [
{
"name": "APEffectiveBase",
"label": "Baseline"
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
"name": "RTRAPPlanGrossRev",
"label": "Planned Gross Revenue"
},
{
"name": "RTRAPPlanNonPromoSpend",
"label": "Planned Non Promo Spend"
},
{
"name": "RTRAPPlanFixProSpend",
"label": "Planned Fixed Promo Spend"
},
{
"name": "RTRAPPlanVarProSpend",
"label": "Planned Variable Promo Spend"
},
{
"name": "RTRAPPlanTotalProSpend",
"label": "Planned Total Promo Spend"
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
}
],
"type": "filter",
"name": "Planning"
},
{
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
],
"type": "filter",
"name": "Latest Estimate"
},
{
"measures": [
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
}
],
"type": "filter",
"name": "Actual"
},
{
"measures": [
{
"name": "APEffectiveBase",
"label": "Baseline"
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
"name": "RTRAPPlanGrossRev",
"label": "Planned Gross Revenue"
},
{
"name": "RTRAPPlanNonPromoSpend",
"label": "Planned Non Promo Spend"
},
{
"name": "RTRAPPlanFixProSpend",
"label": "Planned Fixed Promo Spend"
},
{
"name": "RTRAPPlanVarProSpend",
"label": "Planned Variable Promo Spend"
},
{
"name": "RTRAPPlanTotalProSpend",
"label": "Planned Total Promo Spend"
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
}
],
"type": "filter",
"name": "All"
},
{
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
"name": "RTRAPPlanVsLYVolume",
"label": "Planned vs LY Volume %"
},
{
"name": "APPlanvsTargetVolume",
"label": "Planned vs Target Volume"
},
{
"name": "APLEVolumevsTargetResult",
"label": "LE vs Target Volume"
},
{
"name": "APTargetVolume",
"label": "Target Volume"
}
],
"type": "scorecard",
"name": "ScoreCard"
}
]
},
"filters": [
{
"label": "Period",
"type": "periodmonth",
"name": "periodmonth"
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
"ProgressBar1": {
"KPIGroup": "ScoreCard",
"value": "APActualizedTotalVolume",
"minValue": 0,
"maxValue": "RTRAPPlanTotalVolume"
},
"ProgressBar2": {
"KPIGroup": "ScoreCard",
"value": "APActualGrossRevResult",
"minValue": 0,
"maxValue": "RTRAPPlanGrossRev"
},
"ProgressBar3": {
"KPIGroup": "ScoreCard",
"value": "APActualNonPromoSpend",
"minValue": 0,
"maxValue": "RTRAPPlanNonPromoSpend"
},
"ProgressBar4": {
"KPIGroup": "ScoreCard",
"value": "APActualTotalPromoSpend",
"minValue": 0,
"maxValue": "RTRAPPlanTotalProSpend"
},
"ProgressBar5": {
"KPIGroup": "ScoreCard",
"value": "APActualNetRevenue",
"minValue": 0,
"maxValue": "RTRAPPlanNetRevenue"
},
"ProgressBar6": {
"KPIGroup": "ScoreCard",
"value": "APActualGrossProfit",
"minValue": 0,
"maxValue": "RTRAPPlanGrossProfit"
},
"Gauge1": {
"KPIGroup": "ScoreCard",
"value": "RTRAPPlanVsLYVolume",
"minValue": -30,
"maxValue": 30,
"distributiontype": "equal",
"distributionvalue": 5
},
"Gauge2": {
"KPIGroup": "ScoreCard",
"value": "APPlanvsTargetVolume",
"minValue": -5000000,
"maxValue": 5000000,
"distributiontype": "equal",
"distributionvalue": 5
},
"Gauge3": {
"KPIGroup": "ScoreCard",
"value": "APLEVolumevsTargetResult",
"minValue": -5000000,
"maxValue": 5000000,
"distributiontype": "equal",
"distributionvalue": 5
},
"Gauge4": {
"KPIGroup": "ScoreCard",
"value": "RTRAPActualROI",
"minValue": 0,
"maxValue": "RTRAPPlanROI",
"distributiontype": "equal",
"distributionvalue": 5
},
"Gauge5": {
"KPIGroup": "ScoreCard",
"value": "RTRAPActualProfitMargin",
"minValue": 0,
"maxValue": "RTRAPPlanProfitMargin",
"distributiontype": "equal",
"distributionvalue": 5
},
"Gauge6": {
"KPIGroup": "ScoreCard",
"value": "RTRAPLEProfitMargin",
"minValue": 0,
"maxValue": 100,
"distributiontype": "equal",
"distributionvalue": 5
},
"FlatList": {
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
"width": "250px"
},
"mode": "hierarchy",
"fixed": true,
"coltype": "attribute"
},
{
"format": [
"number"
],
"style": {
"width": "130px"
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
},
"grouping": {
"cols": [],
"rows": [
[
"category",
"subcategory",
"brand",
"product"
],
[
"Total"
]
]
},
"coldims": [
"kpidimension"
],
"rowdims": [
"productdimension",
"timedimension"
]
},
"ScoreCard": {
"KPIGroup": "ScoreCard",
"RowLabels": [
"Plan",
"LE",
"Actual"
],
"ColumnLabels": [
"Volume",
"Gross Revenue",
"Non Promotion Spend",
"Promotion Spend",
"Net Revenue",
"Profit",
"Profit Margin (%)",
"ROI (%)"
],
"MatrixRows": 3,
"MatrixColumns": 8
}
}
}
```