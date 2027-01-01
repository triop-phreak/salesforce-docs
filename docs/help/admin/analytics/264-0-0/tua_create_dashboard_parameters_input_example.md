---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4fe57b1f15577bc92aa74b82497964adccaed5f9cc989337c3df1c6a4fd611c
title: Model Hypothetical Scenarios by Using Parameter Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_parameters_input_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_parameters_input_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8df417e213cd61ada166d169875ecbafc409074e8b86ab413f76f8ccf92f806
description: Enter text, numbers, or dates into parameter widgets for lookup and modeling hypothetical scenarios. Dashboard calculations update instantly by using your custom values rather than just existing data.
products:
  - Tableau Next
release: "264"
---
# Model Hypothetical Scenarios by Using Parameter Inputs

Enter text, numbers, or dates into parameter widgets for lookup and modeling hypothetical scenarios. Dashboard calculations update instantly by using your custom values rather than just existing data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

In this example, logistics managers can use manual date entries to perform "what-if" analysis on project timelines without altering live data. By manually inputting hypothetical ship date delays, the dashboard instantly recalculates downstream impacts and identifies potential bottlenecks.

1. Create a parameter.
    1. Parameter Name: Shipping Delay
    2. Data Type: **Date**
    3. Parameter Type: **Single Value**
    4. Default Value: Today's date
2. Create a calculated field for the parameter with the logic for evaluating the ship\_date field.
3. Open the dashboard and add a parameter widget.
4. Click **Add Parameter** and select your parameter.
5. Save and preview your dashboard.
6. Test the parameter by using the date picker to view how date changes impact the dashboard.