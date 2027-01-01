---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51be1f51c8ea31730f577fd421b169f3ec0684e74dba2712936b092e50ae173c
title: Tips for Working with SAQL Queries in the Query Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_step_saql_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_saql_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3309a092dd5e05d8b6896377f2479503dd65e44a6dbb150abeb23ff86e08cdd
description: Queries created or edited in the query editor have unique characteristics compared to other queries, like those queries created in the lens. Review the following tips for working with queries created in the query editor.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Tips for Working with SAQL Queries in the Query Editor

Queries created or edited in the query editor have unique characteristics compared to other queries, like those queries created in the lens. Review the following tips for working with queries created in the query editor.

Sorting in a Stacked Bar or Stacked Column Chart

Sorting works differently in stacked bar and stacked column charts depending on whether the underlying query is created in the lens or query editor. To see the difference, let’s start by creating a stacked bar chart in the lens. The chart shows the number of cases, grouped by industry and account type. The chart is sorted in descending order. Notice how the total bar size shortens. (For advanced users who modify the dashboard JSON, charts created in the lens have query type `aggregateflex`.)

![The stacked bar chart shows count of rows with a bar for each industry, and each bar is segmented by account type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_step_aggflex_SortedInStackedBar.png)

If you customize the query in the query editor, the results sort differently—even if you don’t change the sort order. The same bars appear, but in a different order. (For advanced users, the query type changes from `aggregateflex` to `saql` in the dashboard JSON when you edit the query in the query editor.)

![The saql step type shows the same bars in a different order, sorting on the Customer account type segment for each bar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_step_saql_missortedInStackedBar.png)

Although it looks like the results aren’t sorted, they are. The results are sorted in descending order based on the first account-type segment for each industry. Notice how the blue segments get shorter as you scan down the chart.

If you’re wondering how to sort the results based on total bar size, like we saw when we first created the chart in the lens, perform these tasks.

1. In the lens, create the chart by adding the measure and groupings (one for Bars and another for Bar Segments).
    
    ![The stacked bar chart counts the number of rows, contains a bar for every industry, and each bar is segmented by the account type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_stacked_bar.png)
2. Click ![Table Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_table_mode_button.png) and select ![Compare Table button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_compare_table_icon.png) to switch to a compare table.
    
    ![The compare table shows the counts for each industry and account type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_stacked_bar_compare_table.png)
3. Add another Count of Rows measure by clicking **+** under Measures, and then clicking **Count** | **Rows**. You’re going to total the values for all account types for each industry, and then sort based on that total using the windowing function.
4. For the second Count of Rows measure, click the down arrow and select **Edit this Column**.
    
    ![The column options appear after you click the dropdown arrow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_stacked_bar_compare_table_edit_column.png)
5. Select **Sliding Window** under Calculation, select **Sum** as the function, remove the start and end values for the window, select the **Account.Industry** as the reset group, and then click **Apply**. This calculation combines the counts for both account types for each industry.
    
    ![The second Count of Rows function](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_stacked_bar_compare_table_column_edited.png)
6. To sort the results based on this new total, select the dropdown arrow for this measure and select **Sort Descending**.
    
    ![The Sort Descending option appears at the top of the list of column options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_stacked_bar_compare_table_sortedColumn.png)
7. To view the results as a stacked bar or column chart, select ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and select the chart.
    
    ![The visualization shows a separate stacked bar chart for each measure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_stacked_bar_sortedByTotal.png)
    
    When you view the query for the chart in the query editor, you see the following SAQL query.
    
    ```
    q = load "case95";
    result = group q by ('Account.Industry', 'Account.Type');
    result = foreach result generate q.'Account.Industry' as 'Account.Industry', q.'Account.Type' as 'Account.Type', count(q) as 'A';
    result = group result by ('Account.Industry', 'Account.Type');
    result = foreach result generate 'Account.Industry', 'Account.Type', sum(A) as 'A', sum(sum(A)) over ([..] partition by 'Account.Industry' ) as 'B';
    result = order result by ('B' desc);
    result = limit result 2000;
    ```
8. To hide the second measure that we created for sorting purposes, click the dropdown arrow for that measure, and then select **Hide**.
    
    ![The stacked bar chart only appears for the original Count of Rows measure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_stacked_bar_hiddenMeasurel.png)
    
    The hidden measure appears under Unused Fields in the left pane.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If you hide a column in the query editor and then edit the SAQL query, the column will display again.
9. To apply the changes, click **Update**.