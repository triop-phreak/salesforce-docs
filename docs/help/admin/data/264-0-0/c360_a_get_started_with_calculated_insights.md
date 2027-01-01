---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f22382ae97ce563b2c119b1ab1bde8641fef6a50d06c1654487cec52786e864a
title: Create a Calculated Insight with SQL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_get_started_with_calculated_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c996d6edb95d3129037da671441b2fd18ced68a426a75b93ba2e51b6f81942ca
description: Create a calculated insight with Data 360 SQL. Use SQL Insights Builder to validate your query and preview sampled results.
products:
  - Data 360
release: "264"
---
# Create a Calculated Insight with SQL

Create a calculated insight with Data 360 SQL. Use SQL Insights Builder to validate your query and preview sampled results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d171785e61">User Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171785e61 ">To create calculated insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171785e61 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The Data 360 Calculated Insights Agent is a beta feature for Pro Code calculated insight authors. It's unavailable in Government Cloud. Before you use the agent, enable **Data 360 Calculated Insights Agent** from **Feature Manager** in Data Cloud Setup. For steps, see [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&release=264.0.0&type=5 "You can enable Data 360 features using the Feature Manager. This screen is visible only when there are one or more features to enable or disable.").

1. In Data Cloud, go to the Calculated Insights tab, and click **New**.
2. From the Data Space dropdown, select a data space.
    
    You can use only the data spaces that you have access to. Only the objects that are included in the data space are available to create a calculated insight.
3. Select **Calculated Insights**.
4. Select **Use SQL Insights Builder**, and then click **Next**.
    
    Use SQL Insights Builder to create new calculated insights. Existing calculated insights open in the authoring experience used when you created them.
5. Enter the calculated insight name.
    
    The Calculated Insight API Name field is auto-filled.
6. To use the Calculated Insights Agent for help writing SQL, open the agent selector dropdown, select **Data Cloud Calculated Insights Agent**, and click **Select**.
    
    If you use the agent, describe the calculated insight that you want to create. Include required metrics, dimensions, filters, and any relevant business logic. Optionally, identify data model objects or calculation methods that you want the agent to use.
7. Enter or edit a Data 360 SQL query that defines the calculated insight.
    
    SQL Insights Builder highlights SQL syntax and suggests object names, field names, and functions. Use a common table expression (CTE) with a `WITH` clause to organize multi-step query logic. To confirm whether a function or operator works in Calculated Insights, see the [Data 360 SQL Function and Operator Support Matrix](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/support-matrix.html).
8. To check that your SQL is valid, click **Check Syntax**.
    
    Correct any syntax errors before you save the calculated insight.
    
    ![Create a Calculated Insight Using SQL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_creating_calculated_insight_using_SQL.png)
9. To preview sampled results, click **Data Lens**.
    
    Use the preview to review the shape of the calculated insight, including its dimensions and measures, before you activate it. Review the results to confirm that they match your expectations. Data Lens can use sampled data, depending on the size of the objects in the query.
10. Click **Activate**.
11. From the Schedule dropdown, select a schedule.
12. Select the start date and time for the schedule.
13. Click **Enable**.

The calculated insight appears on the record home page.

#### See Also

- [_Trailhead_: Data 360 Insights Using SQL](https://trailhead.salesforce.com/content/learn/modules/customer-data-platform-insights-using-sql?trail_id=enhance-data-in-customer-data-platform)