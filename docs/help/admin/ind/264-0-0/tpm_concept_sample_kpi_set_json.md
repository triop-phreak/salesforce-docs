---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7056189ec49e1121418fb1830970fb371fbc233a94f1c3017109a92a1f1664b
title: Sample KPI Set JSON
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_sample_kpi_set_json.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_sample_kpi_set_json.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b645405c716ae7059862cf87bc6a5cd318c66a496cdd32071e115a88a202b468
description: When a KPI set is changed, the system generates the configuration JSON and sends the JSON to the processing service to transport the details of the KPI set across the deployment stages.
products:
  - Consumer Goods
release: "264"
---
# Sample KPI Set JSON

When a KPI set is changed, the system generates the configuration JSON and sends the JSON to the processing service to transport the details of the KPI set across the deployment stages.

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

Here’s a sample KPI set JSON file.

```
{
"measures":[
{
"valuetype":"Price",
"type":"read",
"storageoptions":{
"writeback":false
},
"name":"BasePrice",
"display":{
"subsets":["Planning","Finance"],
"round":2,
"enabled":true
},
"datasource":{
"tablename":"accountproductmeasure",
"measurecode":"BASP",
"aggregationmode":"standard"
},
"aggregation":{
"timerule":"aggregate",
"skippeddimensions":["Tactic"]}
},
{
"valuetype":"Volume",
"type":"read",
"totalcalculation":{
"rule":"sum"
},
"storageoptions":{
"writeback":false
},
"name":"PlanBaseVolume",
"display":{
"subsets":["Planning","Monitoring"],
"round":0,
"enabled":true
},
"datasource":{
"weekoffset":0,
"tablename":"weeklymeasureint",
"measurecode":"BSL",
"aggregationmode":"standard"
},
"aggregation":{
"timerule":"aggregate",
"skippeddimensions":["Tactic"],
"rule":"sum"
}
},
{
"valuetype":"Volume",
"type":"editable",
"totalcalculation":{
"rule":"sum"
},
"storageoptions":{
"writeback":false,
"storagelevels":["Product"]
},
"name":"OverrideIncrVolume",
"editable":{
"storagelevel":"inputlevel",
"enablepastweeks":false,
"editmode":"week",
"code":"OIV"
},
"distribution":{
"timehierarchydisttype":"equal",
"planhierarchydisttype":"equal",
"distributionorder":"TimeThenPlan"
},
"display":{
"subsets":["Planning","Monitoring"],
"round":0,
"enabled":true
},
"aggregation":{
"timerule":"aggregate",
"rule":"sum"}
},
{
"type":"compound",
"name":"TotalVolume_Compound",
"children":[
{
"name":"ProPlanTotalVolume",
"compoundmain":true
},
{
"name":"ProUpliftPercent",
"compoundmain":false
},
{
"name":"ProPlanIncrVolume","compoundmain":false
}
]
},
{
"valuetype":"Volume",
"type":"editable_calculated",
"totalcalculation":{
"rule":"sum"
},
"storageoptions":{
"writeback":true,
"tablename":"weeklypromotionmeasureresult",
"storagelevels":["Product"],"code":"PPIV"},
"name":"ProPlanIncrVolume",
"formula":"(ProPlanTotalVolume, PlanBaseVolume) => {return
ProPlanTotalVolume - PlanBaseVolume;}",
"editable":
{
"storagelevel":"inputlevel",
"enablepastweeks":false,
"editmode":"all",
"code":"PPIV"
},
"distribution":{
"timehierarchydisttype":"equal",
"planhierarchydisttype":"equal",
"distributionorder":"TimeThenPlan"
},
"display":{
"subsets":["Planning","VPC"],
"round":0,
"enabled":true
},
"compoundmain":false,
"aggregation":{
"timerule":"aggregate",
"skippeddimensions":["Tactic"],
"rule":"sum"
}
},
{
"valuetype":"Volume",
"type":"editable_calculated",
"totalcalculation":{
"rule":"sum"
},
"storageoptions":{
"writeback":false,
"storagelevels":["Product"]
},
"name":"ProPlanTotalVolume",
"formula":"(PlanBaseVolume, ProPlanIncrVolume, ProUpliftPercent, ManualInput)
=> {\r\n\tif (ManualInput === undefined) {\r\n\t\treturn
PlanBaseVolume;\r\n\t}\r\n\tif (ManualInput === 'ProPlanIncrVolume')
{\r\n\t\treturn PlanBaseVolume + ProPlanIncrVolume;\r\n\t}\r\n\tif (ManualInput
=== 'ProUpliftPercent') {\r\n\t\treturn PlanBaseVolume * (1 +
(ProUpliftPercent/ 100.0));\r\n\t}\r\n\treturn 0;\r\n}",
"editable":{
"storagelevel":"inputlevel",
"enablepastweeks":false,
"editmode":"all",
"code":"PPTV"
},
"distribution":{
"timehierarchydisttype":"equal",
"planhierarchydisttype":"equal",
"distributionorder":"TimeThenPlan"
},
"display":{
"subsets":["Planning","VPC"],
"round":0,
"enabled":true
},
"compoundmain":true,
"aggregation":{
"timerule":"aggregate",
"skippeddimensions":["Tactic"],
"rule":"sum"
}
},
{
"valuetype":"Percentage",
"type":"editable_calculated",
"totalcalculation":{
"rule":"formula"},
"storageoptions":{
"writeback":false,
"storagelevels":["Product"]
},
"name":"ProUpliftPercent",
"formula":"(ProPlanTotalVolume, PlanBaseVolume) => {\r\n\treturn
(PlanBaseVolume != 0 && PlanBaseVolume != null) ? (ProPlanTotalVolume===
PlanBaseVolume ? null : 100 * (ProPlanTotalVolume- PlanBaseVolume) /
PlanBaseVolume) : null;\r\n}",
"editable":{
"storagelevel":"inputlevel",
"enablepastweeks":false,
"editmode":"all",
"code":"LIFT"
},
"distribution":{
"timehierarchydisttype":"equal",
"planhierarchydisttype":"equal",
"distributionorder":"TimeThenPlan"
},
"display":{
"subsets":["Planning","VPC"],
"round":2,
"enabled":true
},
"compoundmain":false,
"aggregation":{
"timerule":"formula",
"skippeddimensions":["Tactic"],
"rule":"formula"
}
},
{
"valuetype":"Money",
"type":"calculated",
"totalcalculation":{
"rule":"sum",
"cumulative":"off"
},
"storageoptions":{
"writeback":false
},
"name":"BaseRevenue",
"formula":"(PlanBaseVolume,BasePrice)=>{ return PlanBaseVolume *
BasePrice;}",
"display":{
"subsets":["Planning","Monitoring"],
"round":2,
"enabled":false
},
"aggregation":{
"timerule":"aggregate",
"skippeddimensions":["Tactic"],
"rule":"sum"
}
}
],
"axis":{
"y":["measures","Tactic","Product"],
"x":"Week"
}
}
```