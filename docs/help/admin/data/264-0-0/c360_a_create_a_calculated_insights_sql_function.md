---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50b2c2445cf4ea9d68a2da2c1324e5140428c984caea1c9074eaf47185a27e30
title: Use SQL to Create Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_calculated_insights_sql_function.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_calculated_insights_sql_function.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6b0d36312ae7b40b7c93c02b3031c09f3c388cb338cd1a0ac152fef90d14fd5
description: Use SQL to create calculated or streaming insights from data. Apply supported syntax, functions, operators, and data types.
products:
  - Data 360
release: "264"
---
# Use SQL to Create Insights

Use SQL to create calculated or streaming insights from data. Apply supported syntax, functions, operators, and data types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50.495049504950494%">
        <col style="width:49.504950495049506%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d145426e68">User Permission Set
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145426e68 ">To create an insight:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145426e68 ">
            <p>Permission set: </p>
            <ul>
              <li>Data Cloud Architect</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

SQL authoring gives you direct control over how an insight filters, joins, groups, and aggregates data. Use SQL to define reusable metrics with logic that requires SQL expressions or spans multiple objects.

## Choose a SQL Insight Type

Choose an insight type based on how quickly the source data and metrics change.

- To calculate reusable multidimensional metrics from batch data, [create a calculated insight using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&release=264.0.0&type=5 "Create a calculated insight with Data 360 SQL. Use SQL Insights Builder to validate your query and preview sampled results."). Calculated insights process data on a schedule and support metrics such as customer lifetime value, recency, frequency, and monetary value.
- To calculate time-based metrics from near real-time engagement data, [create a streaming insight using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_streaming_insight_using_sql.htm&release=264.0.0&type=5 "Write SQL expressions to compute streaming metrics across dimensions from your near real-time data sources. A streaming insight analyzes data at specific points in time. Streaming insights help build time series aggregations in near real time to orchestrate and optimize your data within Data 360."). Streaming insights use window functions to aggregate events as the data arrives.

## Plan an Insight SQL Query

An insight query selects source data and defines at least one measure. Add dimensions to group each measure into categories that support your segmentation, activation, or analysis use case.

Measure

A quantitative value produced by an aggregation function, such as a total amount or record count.

Dimension

A qualitative field that categorizes and groups measures, such as a product name, date, or profile ID.

Before you write the query, identify the DMOs and relationships that provide the metric. Then choose functions and operators that support the source and output data types. Use the SQL reference topics to design and validate the query:

- [Create a Calculated Insight with SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&release=264.0.0&type=5 "Create a calculated insight with Data 360 SQL. Use SQL Insights Builder to validate your query and preview sampled results.")
- [Create a Streaming Insight Using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_streaming_insight_using_sql.htm&release=264.0.0&type=5 "Write SQL expressions to compute streaming metrics across dimensions from your near real-time data sources. A streaming insight analyzes data at specific points in time. Streaming insights help build time series aggregations in near real time to orchestrate and optimize your data within Data 360.")
- [SQL Rules for Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_general_sql_rules.htm&release=264.0.0&type=5 "When you create a calculated insight with Data 360 SQL, follow output requirements and function support constraints.")
- [Data 360 SQL Functions for Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_aggregates.htm&release=264.0.0&type=5 "Use the Data 360 SQL functions that calculated insights support.")
- [Data 360 SQL Operators for Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_operators.htm&release=264.0.0&type=5 "Calculated insights support these Data 360 SQL operators.")
- [Data Types for Insights SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_insight_sql_data_types.htm&release=264.0.0&type=5 "When you define a calculated or streaming insight with SQL in Data 360, use the supported data types for your measures and dimensions. Measures are the numerical values you aggregate; dimensions are the qualitative fields you group by.")
- [SQL Use Cases for Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_use_cases.htm&release=264.0.0&type=5 "Use these Data 360 SQL examples to create calculated insights for marketing, sales, and service use cases.")
- [Legacy SQL Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_legacy_sql_insights.htm&release=264.0.0&type=5 "Existing Legacy SQL calculated insights continue to run and remain supported. For new calculated insights, use Data 360 SQL to access its expanded function library and authoring experience.")

- **[Create a Calculated Insight with SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&release=264.0.0&type=5)**  
    Create a calculated insight with Data 360 SQL. Use SQL Insights Builder to validate your query and preview sampled results.
- **[Create a Streaming Insight Using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_streaming_insight_using_sql.htm&release=264.0.0&type=5)**  
    Write SQL expressions to compute streaming metrics across dimensions from your near real-time data sources. A streaming insight analyzes data at specific points in time. Streaming insights help build time series aggregations in near real time to orchestrate and optimize your data within Data 360.
- **[SQL Rules for Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_general_sql_rules.htm&release=264.0.0&type=5)**  
    When you create a calculated insight with Data 360 SQL, follow output requirements and function support constraints.
- **[Data Types for Insights SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_insight_sql_data_types.htm&release=264.0.0&type=5)**  
    When you define a calculated or streaming insight with SQL in Data 360, use the supported data types for your measures and dimensions. Measures are the numerical values you aggregate; dimensions are the qualitative fields you group by.
- **[Data 360 SQL Functions for Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_aggregates.htm&release=264.0.0&type=5)**  
    Use the Data 360 SQL functions that calculated insights support.
- **[Data 360 SQL Operators for Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_operators.htm&release=264.0.0&type=5)**  
    Calculated insights support these Data 360 SQL operators.
- **[SQL Use Cases for Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_use_cases.htm&release=264.0.0&type=5)**  
    Use these Data 360 SQL examples to create calculated insights for marketing, sales, and service use cases.
- **[Legacy SQL Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_legacy_sql_insights.htm&release=264.0.0&type=5)**  
    Existing Legacy SQL calculated insights continue to run and remain supported. For new calculated insights, use Data 360 SQL to access its expanded function library and authoring experience.