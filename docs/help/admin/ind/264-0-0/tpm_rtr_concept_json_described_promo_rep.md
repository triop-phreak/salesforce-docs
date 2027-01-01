---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2d818a2d66b1fbe48667feaa18752f9ac6ae09c45ab36c742da0f15c9a36ca8
title: Promotion Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_json_described_promo_rep.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_json_described_promo_rep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5800948955569c9ae8815966fb03976458def37a6f81872a90977fa4622b8de4
description: You can use this JSON structure for configuring a Promotion report.
products:
  - Consumer Goods
release: "264"
---
# Promotion Report

You can use this JSON structure for configuring a Promotion report.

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
"name": "PromotionMeasures"
}
],
"attributes": {
"promotiondimension": [
{
"name": "datefrom",
"datatype": "datetime",
"label": "Date From",
"sort": 1
},
{
"name": "datethru",
"datatype": "datetime",
"label": "Date Thru"
},
{
"name": "instoredatefrom",
"datatype": "datetime",
"label": "In Store From",
"sort": 1
},
{
"name": "instoredatethru",
"datatype": "datetime",
"label": "In Store Thru"
},
{
"name": "type",
"label": "Promotion Type"
},
{
"name": "slogan",
"label": "Promotion Slogan"
},
{
"name": "id",
"label": "Name"
},
{
"name": "phase",
"label": "Phase"
}
],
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
"name": "PlanEffBaseVolume",
"label": "Planned Baseline"
},
{
"name": "RTRPlanIncrVolume",
"label": "Planned Incr. Volume"
},
{
"name": "RTRProPlanTotalVolume",
"label": "Planned Total Volume"
},
{
"name": "RTRProPlanGrossRev",
"label": "Planned Gross Revenue"
},
{
"name": "RTRProPlanNonPromoSpend",
"label": "Planned Non Promo Spend"
},
{
"name": "RTRProPlanPromoSpend",
"label": "Planned Promo Spend"
},
{
"name": "RTRProPlanNetRevenue",
"label": "Planned Net Revenue"
},
{
"name": "RTRProPlanGrossProfit",
"label": "Planned Gross Profit"
},
{
"name": "RTRProPlanProfitMargin",
"label": "Planned Profit Margin (%)"
},
{
"name": "RTRProPlanROI",
"label": "Planned ROI (%)"
}
],
"name": "Plan",
"type": "filter"
},
{
"measures": [
{
"name": "ActualizedTotalVolume",
"label": "Actual Total Volume"
},
{
"name": "ActualGrossRevenue",
"label": "Actual Gross Revenue"
},
{
"name": "RTRProActualNonPromoSpend",
"label": "Actual Non Promo Spend"
},
{
"name": "RTRProActualPromoSpend",
"label": "Actual Promo Spend"
},
{
"name": "RTRProActualNetRevenue",
"label": "Actual Net Revenue"
},
{
"name": "RTRProActualGrossProfit",
"label": "Actual Gross Profit"
},
{
"name": "RTRProActualProfitMargin",
"label": "Actual Profit Margin (%)"
},
{
"name": "RTRProActualROI",
"label": "Actual ROI (%)"
}
],
"name": "Actual",
"type": "filter"
},
{
"measures": [
{
"name": "RTRProLETotalVolume",
"label": "LE Total Volume"
},
{
"name": "RTRProLEGrossRevenue",
"label": "LE Gross Revenue"
},
{
"name": "RTRProLENonPromoSpend",
"label": "LE Non Promo Spend"
},
{
"name": "RTRProLEPromoSpend",
"label": "LE Promo Spend"
},
{
"name": "RTRProLENetRevenue",
"label": "LE Net Revenue"
},
{
"name": "RTRProLEGrossProfit",
"label": "LE Gross Profit"
},
{
"name": "RTRProLEProfitMargin",
"label": "LE Profit Margin (%)"
},
{
"name": "RTRProLEROI",
"label": "LE ROI (%)"
}
],
"name": "LE",
"type": "filter"
},
{
"measures": [
{
"name": "RTRProPlanTotalVolume",
"label": "Planned Volume"
},
{
"name": "RTRProPlanGrossRev",
"label": "Planned Gross Revenue"
},
{
"name": "RTRProPlanNonPromoSpend",
"label": "Planned Non Promo Spend"
},
{
"name": "RTRProPlanPromoSpend",
"label": "Planned Promo Spend"
},
{
"name": "RTRProPlanNetRevenue",
"label": "Planned Net Revenue"
},
{
"name": "RTRProPlanGrossProfit",
"label": "Planned Gross Profit"
},
{
"name": "RTRProPlanProfitMargin",
"label": "Planned Profit Margin (%)"
},
{
"name": "RTRProPlanROI",
"label": "Planned ROI (%)"
},
{
"name": "RTRProLETotalVolume",
"label": "LE Total Volume"
},
{
"name": "RTRProLEGrossRevenue",
"label": "LE Gross Revenue"
},
{
"name": "RTRProLENonPromoSpend",
"label": "LE Non Promo Spend"
},
{
"name": "RTRProLEPromoSpend",
"label": "LE Promo Spend"
},
{
"name": "RTRProLENetRevenue",
"label": "LE Net Revenue"
},
{
"name": "RTRProLEGrossProfit",
"label": "LE Gross Profit"
},
{
"name": "RTRProLEProfitMargin",
"label": "LE Profit Margin (%)"
},
{
"name": "RTRProLEROI",
"label": "LE ROI (%)"
},
{
"name": "ActualizedTotalVolume",
"label": "Actual Total Volume"
},
{
"name": "ActualGrossRevenue",
"label": "Actual Gross Revenue"
},
{
"name": "RTRProActualNonPromoSpend",
"label": "Actual Non Promo Spend"
},
{
"name": "RTRProActualPromoSpend",
"label": "Actual Promo Spend"
},
{
"name": "RTRProActualNetRevenue",
"label": "Actual Net Revenue"
},
{
"name": "RTRProActualGrossProfit",
"label": "Actual Gross Profit"
},
{
"name": "RTRProActualProfitMargin",
"label": "Actual Profit Margin (%)"
},
{
"name": "RTRProActualROI",
"label": "Actual ROI (%)"
}
],
"name": "ScoreCard",
"type": "scorecard"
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
"FlatList": {
"rowdims": [
"promotiondimension",
"productdimension",
"timedimension"
],
"coldims": [
"kpidimension"
],
"grouping": {
"rows": [
[
"phase"
],
[
"category",
"subcategory",
"brand"
],
[
"Total"
]
],
"cols": [
[]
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
5,
"0-P"
],
"columns": [
{
"label": [
"Promotion"
],
"values": [
"promotiondimension.phase",
"promotiondimension.id"
],
"format": [
"string",
"string"
],
"style": {
"width": "100px"
},
"mode": "hierarchy",
"fixed": true,
"coltype": "attribute"
},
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
"Promotion Slogan",
"Promotion Type"
],
"values": [
"promotiondimension.slogan",
"promotiondimension.type"
],
"format": [
"string",
"string"
],
"style": {
"width": "150px"
},
"mode": "lines",
"fixed": false,
"coltype": "attribute"
},
{
"label": [
"In Store Dates"
],
"values": [
"promotiondimension.instoredatefrom",
"promotiondimension.instoredatethru"
],
"format": [
"DD/MM/YYYY",
"DD/MM/YYYY"
],
"style": {
"width": "100px"
},
"mode": "lines",
"fixed": false,
"coltype": "attribute"
},
{
"label": [
"Shipment Dates"
],
"values": [
"promotiondimension.datefrom",
"promotiondimension.datethru"
],
"format": [
"DD/MM/YYYY",
"DD/MM/YYYY"
],
"style": {
"width": "100px"
},
"mode": "lines",
"fixed": false,
"coltype": "attribute"
},
{
"format": [
"number"
],
"style": {
"width": "100px"
},
"mode": "value",
"fixed": false,
"coltype": "value"
}
]
}
]
}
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
"Non-Promotion Spend",
"Promotion Spend",
"Net Revenue",
"Gross Profit",
"Profit Margin (%)",
"ROI (%)"
],
"MatrixRows": 3,
"MatrixColumns": 8
}
}
}
```