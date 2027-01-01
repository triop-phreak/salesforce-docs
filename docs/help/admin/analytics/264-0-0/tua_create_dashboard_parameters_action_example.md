---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 006388e40bb60cfba04d0d40012a801edc43f65d14ef69f39664d4e09a1004c4
title: Navigate Dashboards with Parameter Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_parameters_action_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_parameters_action_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac829e346f6a40fc3f0682138fb185776c1cc4947f39d2b530ea65f80c7d448a
description: Parameter actions enable you to map visualization fields to parameters, transforming static charts into interactive navigation tools. This setup enables users to trigger dashboard updates by clicking data points, streamlining data exploration within a single interface.
products:
  - Tableau Next
release: "264"
---
# Navigate Dashboards with Parameter Actions

Parameter actions enable you to map visualization fields to parameters, transforming static charts into interactive navigation tools. This setup enables users to trigger dashboard updates by clicking data points, streamlining data exploration within a single interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

In this example you're going to set up a parameter to return a value, units\_sold\_by\_region, when users click a visualization data point.

1. Create a parameter.
    1. Parameter Name: Quantity
    2. Data Type: **Number**
    3. Parameter Type: **Single Value**
    4. Default Value: 0
2. Create a calculated field for the parameter that contains logic for the units\_sold\_by\_region field.
3. Open the dashboard and add a parameter widget.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_important.png)
    
    Important If you haven’t done so, create a visualization that contains the fields referenced in the calculated field logic.
4. Click **Add Parameter** and select your parameter.
5. Select a visualization then click the **Actions** tab.
6. Click **Add Action**, **Select Parameter**, then select your parameter.
7. Click **Field** and select units\_sold\_by\_region for the parameter widget to return.
8. Click **Done** and save your dashboard.
9. To see the units sold in the parameter, preview the dashboard and start clicking data points on the visualization.