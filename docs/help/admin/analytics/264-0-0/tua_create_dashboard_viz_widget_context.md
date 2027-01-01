---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d35bc4d1bc0785b0c515507c7a95448d6a72077dfcb249f883591092ee35a8ef
title: Using the Visualization Widget Context Menu
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_viz_widget_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_viz_widget_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5393e15255f6cce842039c28984f67b7e7b29af913715bf11ad33b791372a922
description: In Tableau Next, use a dashboard visualization’s context menu to continue analyzing, capture the current view or its data, or share the visualization with others.
products:
  - Tableau Next
release: "264"
---
# Using the Visualization Widget Context Menu

In Tableau Next, use a dashboard visualization’s context menu to continue analyzing, capture the current view or its data, or share the visualization with others.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

This table describes the visualization widget’s context menu options and what you can do with each.

![Context menu of a visualization wdget in Tableau Next dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_dashboard_viz_widget_context.png)

 
| Menu Item | Description |
| --- | --- |
| Copy Image | Copy an image of the visualization to the clipboard. |
| Download Image | Download an image of the visualization. |
| Download Data | Download the data displayed in the visualization as a CSV file. |
| Explore | Review the visualization with its applied dashboard filters and parameters, then continue analyzing it. |
| Share | Share the visualization with others. |

## Explore a Tableau Next Visualization from a Dashboard

Examine a dashboard visualization in its current context to understand the data it shows. Refine the original if your analysis warrants it, or continue your data exploration with a new visualization that starts with the current dashboard filters. For example, after filtering a sales dashboard to the West region, edit the source to add a target reference line for all regions.Or, clone the filtered visualization to analyze West sales by product category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37964e178">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37964e178 ">To work with Tableau Next visualization widgets:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37964e178 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

              </tr>
            </tbody>
          </table>

1. In a dashboard, from the visualization widget’s context menu, click **Explore**.
    
    ![The Explore option in a Tableau Next visualization widget’s context menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_dashboard_viz_widget_explore.png)
2. To continue your analysis, choose one of these options:
    - Click **Clone** to open a copy of the visualization with the current dashboard filters as its starting point. The original visualization remains unchanged.
    - Click **Edit Source** to modify the original visualization without the applied dashboard filters and parameters.