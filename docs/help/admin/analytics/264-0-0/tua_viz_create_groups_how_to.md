---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48e8858255c5ea12b0c4f504c9b43720ff91aa4707b3c546203f20f869efdc2d
title: Group Dimension Members to Simplify Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_viz_create_groups_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_viz_create_groups_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d7624c4111457ea4f5ba11b04c463aa04003f228f171f27964e90a2218f1c21
description: Group related dimension values into meaningful categories to simplify comparisons and highlight patterns in your Tableau Next data. Create groups to compare performance across segments without changing the underlying data.
products:
  - Tableau Next
release: "264"
---
# Group Dimension Members to Simplify Analysis

Group related dimension values into meaningful categories to simplify comparisons and highlight patterns in your Tableau Next data. Create groups to compare performance across segments without changing the underlying data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29225e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29225e56 ">To use groups in Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29225e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

For example, create groups for states based on profitability and compare performance across Top 10 States, Bottom 10 States, and Others to compare profitability across segments and quickly identify leading and underperforming states.

1. Create a group.
    1. From the dimension field's context menu, select **Create Group**.
    2. Enter the group's name, and optionally, a description.
2. Define group members.
    
    1. In **Ungrouped Values** select one ore more dimension values.
    2. To enter a name for the group member, click ![Tableau Next pencil icon in Create Group dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_pencil_icon.png).
    
    ![Tableau Next Create Group dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_group_create.png)
3. Create additional group members as needed.
4. Optionally, group all remaining values.
5. Save the group.
6. Apply the group to your visualization.

![Group applied Tableau Next visualization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_groups.png)