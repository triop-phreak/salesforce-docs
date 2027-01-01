---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b30ad8e2004f1c727b49603af849ded9222c4db9934a80f10554bee368d84bb
title: Learn to Explore Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_explore_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_explore_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c252416899434332278a96c9df26e85156fefa737e174994f5b00cfbcbb12667
description: See what unexpected insights you can surface by interactively exploring and visualizing your data, using CRM Analytics tools.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Learn to Explore Data

See what unexpected insights you can surface by interactively exploring and visualizing your data, using CRM Analytics tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107755e72">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107755e72 ">To view visualizations:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107755e72 ">Use CRM Analytics</td>

            </tr>
          </tbody>
        </table>

- **[Create a Lens](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_view_lens.htm&release=264.0.0&type=5)**  
    When you look at data in an exploratory mode, you do so in a lens. A lens has several aspects: it’s how you view data in a dataset, it’s the place where you explore the data graphically, and it’s the basis for building any dashboard.
- **[Group Your Data into Categories](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_group_by.htm&release=264.0.0&type=5)**  
    Group data to organize it so that the data is displayed in useful categories. You can group your data by up to ten dimensions or date fields in charts and tables, except in blended queries.
- **[Filter Your Data](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_filter.htm&release=264.0.0&type=5)**  
    Apply filters in a lens to unclutter your chart and focus on the subset of data that’s most relevant for your business. You can create partial filters on measures and dimensions. You can also create global lens filters on measures, dimensions, or dates and apply them to the compare table in a single step. You can even apply filter logic to a lens or a dashboard step.
- **[Change the Sort Order](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_sort.htm&release=264.0.0&type=5)**  
    Choose whether data in your chart visualization is sorted ascending, sorted descending, or unsorted.
- **[Change the Chart Type](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_change_chart_type.htm&release=264.0.0&type=5)**  
    Switch between chart types to see which visualization options tell the most compelling story for your data.
- **[Change Measures](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_change_measures.htm&release=264.0.0&type=5)**  
    Your choice of measure defines your entire visualization and determines the scope of your exploration. For example, change the measure and the aggregation method from “Count of Opportunities” to “Sum of Amount.” Then add a second measure to see 2 visualizations side by side.
- **[Format Numbers](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_format_numbers.htm&release=264.0.0&type=5)**  
    Choose either preset or custom number formats. Specify custom formats for positive, negative, and zero values.
- **[Drill Deeper Into Data](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_drill.htm&release=264.0.0&type=5)**  
    You can drill deeper into your data to explore the underlying information and surface hidden insights.
- **[Focus on Selected Data](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_focus.htm&release=264.0.0&type=5)**  
    You can focus your exploration by changing the view to include only specific data from an existing table or chart.
- **[Explore Multiple Datasets with a Single Query](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_data_blending.htm&release=264.0.0&type=5)**  
    Answers to business questions sometimes require context beyond the current dataset. Or, your dataset structure may not match the way you want to explore your data. To surface insights that require data from disparate datasets, blend the data from multiple datasets in a lens. Then query the blended data just as you would with a single dataset.
- **[Optimize Data Operations with Semi and Anti Joins](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_data_join.htm&release=264.0.0&type=5)**  
    Semi- and anti-joins offer a straightforward way to compare datasets in a lens. They're particularly useful for identifying the presence or absence of related rows without needing complex queries. For example, you can easily find accounts that have at least one opportunity or those that have no opportunities.
- **[Change the Chart Scale](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_change_chart_scale.htm&release=264.0.0&type=5)**  
    With some data, a chart displays values that range widely on an axis and make the visualization more difficult to understand. You can constrict the range's scale by applying a logarithmic scale. Scaling is available for certain charts only.
- **[Return to a Previous View by Using History](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_view_history.htm&release=264.0.0&type=5)**  
    Exploring your data can lead you down many paths. Not all of them are fruitful, and that’s OK. CRM Analytics keeps a full history of your activity in a lens. If you’ve changed your lens in undesired ways, or just want to see those nifty animations again, use history to backtrack quickly to a previous state in your visualization.
- **[Limit the Size of Your Query Results](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_limit_query_size.htm&release=264.0.0&type=5)**  
    Interested in reviewing just the top 10 accounts in your product pipeline—without excessive scrolling? To fast-track to meaningful insights and for improved performance on your dashboards, you can limit the size of query results in a lens.
- **[View the Query Behind Your Lens](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_view_saql.htm&release=264.0.0&type=5)**  
    CRM Analytics uses Salesforce Analytics Query Language (SAQL) or Salesforce Object Query Language (SOQL) behind the scenes in lenses and dashboards to gather data for visualizations. You can view and edit the underlying code that’s written as you explore, or copy it for use elsewhere.
- **[Clip a Lens to a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_clip_lens.htm&release=264.0.0&type=5)**  
    To include the lens in a dashboard, clip it. When you clip the lens, CRM Analytics adds a query to all the open dashboards. If a dashboard isn’t open, CRM Analytics adds the query to a new dashboard in dashboard designer. After you add the query to the designer, you can apply it to a widget in the dashboard. The widget overrides the visualization settings of the lens—the widget determines how to display the results of the query.
- **[Create a Model from a Lens](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_create_lens.htm&release=264.0.0&type=5)**  
    Quickly create a model from a CRM Analytics lens. After creating a lens to explore your data, you can easily get insights directly from the lens. Filters that are applied to the lens get persisted saving you time with model setup.