---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee1b3c96ac9f669cf8a304dcedd53738e9aade85e5917bbaeca2a4e10c376997
title: Simplify Cross-Functional Analysis by Using Multi-Model Filtering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_sdm_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_sdm_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bb7d3cb6aa86c89cae55ea2badb3fc3441d2e9277dc32d7b6ac3450861151f3
description: Filter fields across separate objects and visualizations that have disparate semantic data models with a single dashboard interaction.
products:
  - Tableau Next
release: "264"
---
# Simplify Cross-Functional Analysis by Using Multi-Model Filtering

Filter fields across separate objects and visualizations that have disparate semantic data models with a single dashboard interaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43930e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43930e54 ">To edit the Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43930e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. In the dashboard editor, select the filter widget you want to configure.
2. Go to the Actions tab.
    
    ![Add Action button on the Actions tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_sdm_filter_2.png)
3. Click the Add Action button.
4. To bind the widget to fields in other semantic data models, click **Update Filter**.
    
    ![Add Action button on the Actions tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_sdm_filter.png)
5. For each model you want to include, select the target field that corresponds to your filter.
    
    1. To map to the filter widget, click **Choose Field** and select a model and field.
    2. Click **Select** then **Done**.
    
    The filter widget automatically updates all connected visualizations built on different semantic data models.