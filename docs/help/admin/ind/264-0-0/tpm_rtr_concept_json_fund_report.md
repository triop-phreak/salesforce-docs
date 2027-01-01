---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e3484aa8c6f043848fae45f4f5b2bc67072900639ebab54c2b61c66cbbedf66
title: Fund Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_json_fund_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_json_fund_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7743749b80a3bb6adcef8ad23b210d9b0ef6bf4af0a1550ceed2241bc840cd6a
description: You can use this JSON structure for configuring a Fund report.
products:
  - Consumer Goods
release: "264"
---
# Fund Report

You can use this JSON structure for configuring a Fund report.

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
},
{
"name": "RTRSalesforceMonthlyMeasures"
}
],
"attributes": {
"productdimension": [
{
"name": "category"
},
{
"name": "brand"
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
"name": "FTDR",
"label": "Fixed RDF"
},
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
}
]
},
"filters": [
{
"label": "Period",
"source": "PeriodYear",
"name": "periodyear",
"type": "singleselect"
},
{
"type": "singleselect",
"name": "accountsfids",
"label": "Accounts",
"source": "PlanAccounts"
},
{
"type": "multiselect",
"label": "Categories",
"level": "category",
"required": true,
"name": "productsfids",
"source": "Products"
},
{
"type": "singleselect",
"label": "Product Level",
"name": "productlevel",
"source": "ProductDimension"
}
],
"uimapping": {
"FlatList": {
"rowdims": [
"productdimension",
"timedimension"
],
"coldims": [
"kpidimension"
],
"grouping": {
"rows": [
[
"category",
"brand"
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
3
],
"columns": [
{
"label": [
"Product"
],
"values": [
"productdimension.category",
"productdimension.brand",
"productdimension.promofamily",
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
"width": "150px"
},
"mode": "value",
"fixed": false,
"coltype": "value"
}
]
}
],
"colstyles": {
"product": {
"width": "200px"
},
"time": {
"width": "200px"
},
"kpi": {
"width": "200px"
}
},
"rowstyles": {}
}
}
}
}
```