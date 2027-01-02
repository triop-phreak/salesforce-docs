---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5eed307d2657380a83c0e091d34ff621473818f7502e72e74bad0411779738d6
title: Other Widgets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-lwc-in-db/guides/concept/bi-lwc-in-db-hw-example-other.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-lwc-in-db/guide/bi-lwc-in-db-hw-example-other.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddc3939a656c9417ee9e01a5b8ea7a05efb9959d08fb2eb9e297f78241c1bd96
products:
  - CRM Analytics
---

# Other Widgets

The Hello World example is a simplified scenario. The most common real world use cases are a custom data visualization, a selection widget, or even better, a widget that does both. With practice, you can add anything you want. To see a list, a third-party data visualization integration, a hierarchy, and more widgets, check out the example GitHub repository.

## GitHub Examples

Clone the [GitHub example repository](https://github.com/forcedotcom/sfdx-analytics), `git clone https://github.com/forcedotcom/sfdx-analytics.git`. Open the repository in Visual Studio. The Lightning Web Component examples are in the `quick-start/main/default/lwc` directory and include:

| Example          | Description                                                                                       | Requirements                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `breadcrumb`     | Leaves breadcrumbs as users navigate through a dashboard.                                         | No step or attribute requirements                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `graph`          | Render a graph.                                                                                   | Requires 2 attributes from step results:<ul><li>`sourceField` - graph edge sources (Dimension)</li><li>`destinationField` - graph edge destinations (Dimension)</li><li>`valueField` - Optional numeric weight for an edge (Measure)</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `hierarchy`      | Render results into a hierarchical structure as a tree grid.                                      | Requires 4 attributes from step results: <ul><li>`idColumn` - primary key (Dimension)</li><li>`parentIdColumn` - self-reference to parent record (Dimension)</li><li>`labelColumn` - record label (Dimension)</li><li>`root` - root node (String)</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `libsChartjs`    | Render results using Chart.js.                                                                    | Requires 2 attributes from step results:<ul><li>`measureColumn` - segment size (Measure)</li><li>`labelColumn` - segment label (Dimension)</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `list`           | Render results in a list.                                                                         | Requires a step, but no attributes. Set up the component with a simple step of `Count of Rows` on 1 field and it lists the field results.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `playButton`     | Play recording of dashboard selection changes.                                                    | Requires a step and 1 attribute.<ul><li>`delay` - delay between selection steps in milliseconds (Integer)</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `selectNavigate` | Navigate to another dashboard page.                                                               | Requires a step and 1 attribute.<ul><li>`targetPage` - ID of page to navigate to on selection (String)</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `tdxGanttChart`  | Gantt chart example with multiple attributes exposed for user input in a CRM Analytics dashboard. | Requires 4 attributes from step results, plus formatting attributes: <ul><li>`fromColumn` - start of segment (Dimension)</li><li>`toColumn` - end of segment (Dimension)</li><li>`labelColumn` - segment label (Dimension)</li><li>`colorColumn` - segment color (Dimension)</li><li>`axesType` - the type of axes: `linear` or `time` (String)</li><li>`title` - optional title for the chart (String)</li><li>`titleFontSize` - optional title font size for the chart (Integer)</li><li>`subtitle` - optional subtitle for the chart. (String)</li><li>`subtitleFontSize` - optional subtitle font size for the chart (Integer)</li><li>`theme` - theme to use for the chart (String)</li><li>`backgroundColor` - the background color for the chart (String)</li><li>`label` - the label for the chart (String)</li></ul> |
| `wordcloud2`     | Render a word cloud.                                                                              | Requires 2 attributes from step results, plus formatting attributes: <ul><li>`wordColumn` - column with words to display (Dimension)</li><li>`measureColumn` - numerical value defining word size (Measure)</li><li>`height` - height of the canvas (Integer)</li><li>`width` - width of the canvas (Integer)</li><li>`minTextSize` - minimum size of the text in px (Integer)</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                      |

## Using the Hierarchy Component

To test and play with this component, create a custom static query in the dashboard editor.

![Custom static query for the hierarchy component](https://developer.salesforce.com/media/bi_dev_guide_lwc_in_db/bi_lwc_in_db_hierarchy_query.png)

Drop a component on the dashboard, select **Hierarchy** from the **Lightning Components** list, and use **Existing Query** to set the custom static query as the component step.

In the component properties menu, set the **Component Attributes** to these values.

- **ID Column** - _ID_
- **Parent ID Column** - _ParentID_
- **Label Column** - _Display_
- **Root Node** - _0_

Save your work and preview the dashboard to see the working hierarchy component. If you make any updates to the component attributes, refresh the dashboard in preview mode to render the changes.

## Using the TDX Gantt Chart Demo Component

To test and play with this component, create a custom query in the dashboard editor. Use the Opportunities dataset to create a values table query with six columns. The six columns are **CreatedDate**, **CloseDate**, **Opportunity Name**, **Opportunity Owner**, **Amount**, and **Stage**.

![Values table query for the TDX Gantt Chart Demo component](https://developer.salesforce.com/media/bi_dev_guide_lwc_in_db/bi_lwc_in_db_tdxganttchart_query.png)

Drop a component on the dashboard, select **TDX Gantt Chart Demo** from the **Lightning Components** list, and use **Existing Query** to set the custom query as the component step.

In the component properties menu, set the **Component Attributes** to these values.

- **From Column** - _CreatedDate_
- **To Column** - _CloseDate_
- **Label Column** - _Opportunity Name_
- **Color Column** - _Stage_
- **Axes Type** - _time_
- **Title** - _Deals over Time_
- **Title Font Size** - _22_
- **Subtitle** - _Dealflow Analysis_
- **Subtitle Font Size** - _11_
- **Theme** - _Sunrise_
- **Background Color** - _\#FFFFFF_

Save your work and preview the dashboard to see the working Gantt chart component. If you make any updates to the component attributes, refresh the dashboard in preview mode to render the changes.

## Using the Word Cloud 2 Component

To test and play with this component, create a custom query in the dashboard editor. Use the Opportunities dataset to create a compare table query with a column for Count of Rows and a column for **Scaled Size**. Make the **Scaled Size** column a formula of `A/10`. Group the columns by **Account.Industry**.

![Compare table query for the Word Cloud 2 component](https://developer.salesforce.com/media/bi_dev_guide_lwc_in_db/bi_lwc_in_db_wordcloud2_query.png)

Drop a component on the dashboard, select **Word Cloud 2** from the **Lightning Components** list, and use **Existing Query** to set the custom static query as the component step.

In the component properties menu, set the **Component Attributes** to these values.

- **Words** - _Account.Industry_
- **Measure Column** - _Scaled Size_
- **Height** - _400_
- **Width** - _1000_
- **Min Text Size** - _20_

Save your work and preview the dashboard to see the working word cloud component. If you make any updates to the component attributes, refresh the dashboard in preview mode to render the changes.

**note:** Creating a query first isn’t required. You can also create a query when the component is added to the dashboard. You have the choice to select fields from the existing dataset or to change the data source to another dataset and then select fields.

**See Also**

- [Component Attributes](https://developer.salesforce.com/docs/analytics/bi-dev-guide-lwc-in-db/guide/bi-lwc-in-db-hw-example-attributes.md)
- [CRM Analytics Configuration](https://developer.salesforce.com/docs/analytics/bi-dev-guide-lwc-in-db/guide/bi-lwc-in-db-hw-example-config.md)
- [Lightning Dashboards Configuration](https://developer.salesforce.com/docs/analytics/bi-dev-guide-lwc-in-db/guide/bi-lwc-in-db-hw-example-lightning-dashboard-config.md)
- [Query Data](https://developer.salesforce.com/docs/analytics/bi-dev-guide-lwc-in-db/guide/bi-lwc-in-db-hw-example-query-data.md)
