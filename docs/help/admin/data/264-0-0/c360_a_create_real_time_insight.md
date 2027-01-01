---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bef46d62b914dbf47da72b51ce0f2dfe11e325b51f0753797ba82113861ebb05
title: Create a Real-Time Insight Using Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_real_time_insight.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_real_time_insight.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b2a68a7a1324b98fb9f4f9c32a4b93b58dab19cde9633b6de66316b75e1c10b
description: You can create real-time insights with a real-time data graph and related data model objects (DMOs). A related DMO is a DMO not defined in the real-time data graph but can be used as a real-time dimension.
products:
  - Data 360
release: "264"
---
# Create a Real-Time Insight Using Builder

You can create real-time insights with a real-time data graph and related data model objects (DMOs). A related DMO is a DMO not defined in the real-time data graph but can be used as a real-time dimension.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d34078e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34078e64 ">To create a real-time insight:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34078e64 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, go to the Calculated Insights tab, and click **New**.
2. Select the data space your source data graph lives in.
3. Click **Real-Time Insights**.
4. Click **Use Visual Builder** and click **Next**.
5. Click **Select an Object**.
6. If your Insight includes currency fields, select the **Insight Currency** value at the top of the page.
7. Select a real-time data graph as your input data and click **Next**.
8. (Optional) Add a relative time filter to display data based on a period relative to the current date and time.
    1. Select the **DateTime** field to configure your start time.
    2. Choose the **Relative DateTime** operator.
    3. Select **Interval**.
    4. Enter the Interval value. See [Define Relative Time-Window Metrics](https://help.salesforce.com/s/articleView?id=data.c360_a_insight_relative_time_metrics.htm&release=264.0.0&type=5 "Get real-time Data Cloud insights with metrics based on rolling time windows. Determine metrics using relative timeframes, such as a specified number of past seconds, minutes, or days.") and [Working with Nodes in Visual Insight Builder](https://help.salesforce.com/s/articleView?id=data.c360_a_working_with_nodes_in_builder.htm&release=264.0.0&type=5 "Visual Insight Builder uses a low-code, drag-and-drop interface to simplify the creation of streaming, calculated, and real-time insights. Visual components replace complex code, allowing you to develop metrics and expressions, regardless of technical expertise.").
9. Add measures and dimensions to your insight by clicking **Aggregate**.
    
    You must select at least one measure.
    
    1. Under Measures, click **+**.
    2. Select a metric function and the field that you want to calculate, and then click **Next**. Only Sum and Count are supported for real-time insights.
    3. Enter the metric name, and click **Apply**.
    4. Under Dimensions, click **+**.
    5. Select the field that you want to group by, and click **Next**.
        
        To select a related DMO, toggle **Show related fields**.
    6. Enter the dimension name, and click **Apply**.
    7. Click **Next**.
    8. Name the metric and click **Apply**.
    9. To save the aggregate node, click **Apply**.
10. Name the insight. The Insight API Name field is auto-filled. Click **Save and Enable**.