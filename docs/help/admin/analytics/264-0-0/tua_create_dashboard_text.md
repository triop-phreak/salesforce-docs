---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9dc05cac6f1a762cb1ca0088d9cd23ae0909d2972b8b1fdde9ee5d77ed1d3e7
title: Add Descriptive Text Using the Text Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7df80075db03407983ff6e74d0c5a0d90ed094db2ced19bdf8e72d11db204af4
description: Use text widgets to provide explanations and information to improve user understanding and engagement.
products:
  - Tableau Next
release: "264"
---
# Add Descriptive Text Using the Text Widget

Use text widgets to provide explanations and information to improve user understanding and engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42913e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42913e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42913e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. To insert titles or brief explanations that provide meaning for the data, click the Text widget ![Text widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_text_2.png) and add it to the dashboard.
2. Use the available space in the General section to add your text.
    
    ![Adding text to the text widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_text.png)
3. When you add a measure from a semantic model, you can format how the value is displayed, such as the number of decimal places or the display units. Click **Insert Data** and select **SDM Field**.
    1. Select a semantic model then one of its fields.
    2. From the **Number Format** menu, select a preset for numbers or percentages.
    3. To define your own format, select a custom preset, and then adjust settings such as decimal precision and display units.
4. Add static text to the **No Filter Text** field when an applied filter doesn't return any data.
5. Add static text to the **No Result Text** field when an interaction doesn't show results.
6. Click **Done**.
7. Type in text with the semantic model field for added context, and use the menu to format the text.
    
    ![A semantic model field with a bold format](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_text_3.png)

- **[Add Live Metrics to Tableau Next Text Widgets](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_text_embed_metrics.htm&release=264.0.0&type=5)**  
    Enhance your dashboards by embedding live metric attributes directly into text widgets. This capability provides a highly adaptable formatting space that merges live performance metrics with strategic observations.

#### See Also

- [_Salesforce Help_: Reuse Widgets Across Dashboards and Workspaces](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_reuse.htm&language=en_US)