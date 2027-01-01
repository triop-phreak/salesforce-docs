---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5018dff1a3561000d0d365ce40c36f3e0c57bedc76870c322082a1166cf521f0
title: Combination Chart Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_combination_charts_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_combination_charts_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74a9f692f0968a8551a39afadf557e0681e2ff6815678657c9a917444451c058
description: Use a combination chart to show multiple values against a single axis range, show two chart types together, or compare two continuous summary values.
products:
  - Cross Cloud
release: "264"
---
# Combination Chart Examples

Use a combination chart to show multiple values against a single axis range, show two chart types together, or compare two continuous summary values.

To create chart combinations similar to these examples in Lightning Experience, use the **+Measure** settings in the **Chart Properties** panel. In Salesforce Classic, use the **Plot additional values** settings on the **Chart Data** tab in the chart editor.

## Column-on-Column

To show multiple values against a single axis range, add columns to a column chart.

To create the chart in this example, choose the Vertical Column chart type, set the opportunity sum of amount as the Y-Axis and stage as the X-Axis. Add the sum of expected revenue as a second column chart.

You can quickly compare the actual values against the expected values for each stage.

![Column on column combination chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/reports_combination_charts_multicolumn.png)

## Line-on-Column

To show two chart types together, add a line to a column chart. Using a second axis allows you to add different types of values to the chart.

To create the chart in this example, choose the Vertical Column chart type, set the opportunity sum of amount as the Y-Axis, and set fiscal year as the X-Axis. Add the number of deals as a line chart plotted on a second axis.

You can now see both the total amount and number of deals for each year on a single chart.

![Line on column combination chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/reports_combination_charts_line-on-column.png)

## Line-on-Line

To compare two continuous summary values, add a line to a line chart.

To create the chart in this example, first set up a custom summary formula that calculates a three-week moving average of opportunity amounts. Then choose the Line chart type. Set the opportunity sum of amount as the Y-Axis and date as the X-Axis. Add the calculated three-week moving average as a second line chart.

You can now compare sales against the moving average over time.

![Line on line combination chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/reports_combination_charts_line-on-line.png)

The custom summary formula used in this example is shown here:

`(OppProductTrends__c.Amount__c:SUM+ PREVGROUPVAL(OppProductTrends__c.Amount__c:SUM, OppProductTrends__c.as_of_date__c) + PREVGROUPVAL(OppProductTrends__c.Amount__c:SUM, OppProductTrends__c.as_of_date__c,2))/3`

#### See Also

- [Show Multiple Sets of Data in One Chart](https://help.salesforce.com/s/articleView?id=analytics.reports_combination_charts_using.htm&release=264.0.0&type=5 "A combination chart plots multiple sets of data on a single chart. Each set of data is based on a different field, so values are easy to compare. You can also combine certain chart types to present data in different ways in a single chart.")