---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed7a34f901013b2939c9f958422816aa1a3fc29b4d1770f6bf3f8624091738d5
title: Promotion Tactic Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_json_described_promo_tactic_rep.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_json_described_promo_tactic_rep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5925b66ed45cc80923b9bd8487c049a2a26b144f29e3e999c268df50c4c583c
description: Sample JSON structure for configuring a Promotion Tactic report, listing the promotion, tactic, and product attributes and KPIs available in the report metadata configuration.
products:
  - Consumer Goods
release: "264"
---
# Promotion Tactic Report

Sample JSON structure for configuring a Promotion Tactic report, listing the promotion, tactic, and product attributes and KPIs available in the report metadata configuration.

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

You can maintain one configuration for promotion metadata and tactic metadata for a sales organization. List all the attributes that are required from promotion or tactic object and can be used in any promotion or tactic reports in the configuration.

You can use this JSON structure for configuring a Promotion Tactic report.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

```
{
"datasources": [
{
"name": "PromotionTacticMeasures"
}
],
"attributes": {
"promotiondimension": [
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
"tacticdimension": [
{
"name": "datefrom",
"datatype": "datetime"
},
{
"name": "datethru",
"datatype": "datetime"
},
{
"name": "type"
},
{
"name": "id"
},
{
"name": "compensationmodel"
},
{
"name": "paymentmethod"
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
"name": "Plan",
"type": "filter",
"measures": [
{
"name": "RTRProTacPlanFixedSpend",
"label": "Planned Fixed Spend"
},
{
"name": "RTRProTacPlanVarSpend",
"label": "Planned Variable Spend"
},
{
"name": "RTRProTacPlanTotalSpend",
"label": "Planned Total Spend"
}
]
},
{
"name": "LE",
"type": "filter",
"measures": [
{
"name": "RTRProTacLEFixedSpend",
"label": "LE Fixed Spend"
},
{
"name": "RTRProTacLEVarSpend",
"label": "LE Variable Spend"
},
{
"name": "RTRProTacLETotalSpend",
"label": "LE Total Spend"
},
{
"name": "PaidPayAmount",
"label": "Paid Amount"
},
{
"name": "PendingPayAmount",
"label": "Pending Paid Amount"
}
]
},
{
"name": "Actual",
"type": "filter",
"measures": [
{
"name": "RTRProTacActualFixedSpend",
"label": "Actual Fixed Spend"
},
{
"name": "RTRProTacActualVarSpend",
"label": "Actual Variable Spend"
},
{
"name": "RTRProTacActualTotalSpend",
"label": "Actual Total Spend"
},
{
"name": "PaidPayAmount",
"label": "Paid Amount"
},
{
"name": "PendingPayAmount",
"label": "Pending Paid Amount"
}
]
},
{
"measures": [
{
"name": "RTRProTacPlanFixedSpend",
"label": "Planned Fixed Spend"
},
{
"name": "RTRProTacPlanVarSpend",
"label": "Planned Variable Spend"
},
{
"name": "RTRProTacPlanTotalSpend",
"label": "Planned Total Spend"
},
{
"name": "RTRProTacLEFixedSpend",
"label": "LE Fixed Spend"
},
{
"name": "RTRProTacLEVarSpend",
"label": "LE Variable Spend"
},
{
"name": "RTRProTacLETotalSpend",
"label": "LE Total Spend"
},
{
"name": "RTRProTacActualFixedSpend",
"label": "Actual Fixed Spend"
},
{
"name": "RTRProTacActualVarSpend",
"label": "Actual Variable Spend"
},
{
"name": "RTRProTacActualTotalSpend",
"label": "Actual Total Spend"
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
"tacticdimension",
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
"type"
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
5
],
"columns": [
{
"label": [
"Promotion"
],
"values": [
"promotiondimension.phase",
"promotiondimension.slogan"
],
"format": [
"string",
"string"
],
"style": {
"width": "150px"
},
"mode": "hierarchy",
"fixed": true,
"coltype": "attribute"
},
{
"label": [
"Tactic"
],
"values": [
"tacticdimension.type",
"tacticdimension.id"
],
"format": [
"string",
"string"
],
"style": {
"width": "150px"
},
"mode": "lines",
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
"string",
"string"
],
"style": {
"width": "150px"
},
"mode": "hierarchy",
"fixed": true,
"coltype": "attribute"
},
{
"label": [
"Tactic Dates"
],
"values": [
"tacticdimension.datefrom",
"tacticdimension.datethru"
],
"format": [
"DD/MM/YYYY",
"DD/MM/YYYY"
],
"style": {
"width": "100px"
},
"mode": "lines",
"fixed": true,
"coltype": "attribute"
},
{
"label": [
"Compensation Model"
],
"values": [
"tacticdimension.compensationmodel"
],
"format": [
"string"
],
"style": {
"width": "150px"
},
"mode": "value",
"fixed": true,
"coltype": "attribute"
},
{
"label": [
"Payment Method"
],
"values": [
"tacticdimension.paymentmethod"
],
"format": [
"string"
],
"style": {
"width": "100px"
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
"Fixed Spend",
"Variable Spend",
"Total Spend"
],
"MatrixRows": 3,
"MatrixColumns": 3
}
}
}
```