---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c10eb2b092b835afefe2dfc31f378402421a4ccad09cf2ffe9ed9790139ac0dc
title: Combo Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_combo.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_combo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09b5e72780c8b73deb1b941898fc998646e4cf77bb6c6ff61774057156512e67
description: Use a combo chart to display at least two related series of data, such as discrete grouped values as vertical bars overlaid with a line chart representing an average value.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Combo Charts

Use a combo chart to display at least two related series of data, such as discrete grouped values as vertical bars overlaid with a line chart representing an average value.

## Create a Combo Chart

Use a combo chart to compare two measures by the same dimension. For example, when comparing deal sizes across industries, use a combo chart to analyze the total amount and the number of deals for each industry.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Combo** chart type.
2. In the X-Axis field, add the dimension to analyze the measures by. For example, select **Industry**.
3. In the Y-Axis field, add at least two measures.
4. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.
    
    For example, set the axis mode to specify whether both measures appear on the same axis.
    
    ![CRM Analytics combo chart showing pipeline by industry](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_combo.png)

## Create a Combo Chart with Stacked Bars

In a combo chart, you can change the bar to a stacked bar to show and compare parts of a whole. For example, add a combo chart that analyzes opportunities by industry. Use the line to show total number of opportunities and the bar to show total opportunity amount. You can then divide each bar by forecast type to show the contribution of each type to the total amount. Let’s learn how to build this example.

1. In the dashboard, create a combo chart that shows total opportunity amount as a bar and count of rows as a line, grouped by industry.
    
    ![The combo chart shows Count of Rows as a line and Sum of Amount as bars.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_combo_stackedbar_noStacks.png)
2. Click ![Table Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_table_mode.png), and then click ![Compare Table button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_compare_table_icon.png).
    
    We switched to the compare table so that we can add multiple Sum of Amount measures, each with their own filter. Let’s create a Sum of Amount measure for each forecast category: Best Case, Closed, Commit, and Pipeline. Let’s start by filtering the existing Sum of Amount measure by the Best Case forecast category.
3. To filter the sum by Best Case category, click the dropdown next to Sum of Amount, and select **Add a Filter**.
    
    ![The actions appear to the right of the Sum of Amount measure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_compare_table_add_a_filter.png)
4. Select **Forecast Category** | **Best Case**, and then click **Add**.
    
    This filter applies only to this measure.
    
    ![The Measures section shows the filter for the Sum of Amount measure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_combo_stackedBar_sumFilter.png)
5. To create three more instances of the Sum of Amount measure, click the dropdown arrow next to Sum of Amount, and select **Clone Column**. Repeat this step two more times so that you have four Sum of Amount measures.
    
    You now have four of the same Sum of Amount measures with the same filter.
    
    ![The Measures section shows four Sum of Amount measures and one Count of Rows measure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_combo_stackedBar_fourSums.png)
6. For second, third, and fourth Sum of Amount measures, change the Forecast Category filter to **Closed**, **Commit**, and **Pipeline**, respectively.
    
    ![Each Sum of Amount measure now have a different filter value for Forecast Category.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_combo_stackedBar_newFilters.png)
7. To make the measure labels more descriptive, click the dropdown next to the top Sum of Amount measure, and select **Edit this Column**. Change the column header to “Best Case Total.” Use a similar label for each of the remaining Sum of Amount measures.
    
    ![The compare table shows the new labels for the sum of amount measures.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_combo_stackedBar_changeColumnHeaders.png)
8. Show the widget properties by clicking ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png).
9. In the widget properties, expand the Series section, and then click **Customize series**.
10. To show all Total measures as bars, select each Total measure in the Measure field and then **Bar** in the Show As field.
    
    Leave the Count of Rows measure showing as a line.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note You can also choose **Dot** in the Show As field to create a bullet chart.
    
    ![The combo chart shows all Total measures as bars and the Count of Rows measure as a line.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_combo_stackedBar_showAsBars.png)
11. Under the Combo Chart section, change the Axis Mode to **Dual Axis**, and select **Stack bars** to stack all the bars for each industry.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note The Stack bars option is available when Axis Mode is set to **Single Axis** or **Dual Axis**, not **Small Multiples**. Also, when you set Axis Mode to **Dual Axis**, the first measure appears on the left axis. If the first measure shows as a bar and you stack bars, all bar measures appear on the left axis. Similarly, if the first measure shows as a line and you stack bars, the line measure appears on the left axis and the bar measures appear on the right.
    
    ![The sum of amount measures show as bar segments and the count of rows appears as a line.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_combo_stackedBars_stacked.png)