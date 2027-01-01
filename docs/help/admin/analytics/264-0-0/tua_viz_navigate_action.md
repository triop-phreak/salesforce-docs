---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86632d3506088e30cf822427b5c5e969aaacbcd6f810592da8e8af01d5cb04ca
title: Add a Navigation Action to a Visualization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_viz_navigate_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_viz_navigate_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb2a347eee55a00f513bf4c1b4ccc6062c465063e9f150dbc5e81830dd8c994d
description: Embed navigation actions into your Tableau Next visualization. The navigate action allows users to navigate to external sites with clickable links directly in a visualization data field.
products:
  - Tableau Next
release: "264"
---
# Add a Navigation Action to a Visualization

Embed navigation actions into your Tableau Next visualization. The navigate action allows users to navigate to external sites with clickable links directly in a visualization data field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7998e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7998e54 ">To edit Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7998e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. Select **Navigate to** as the action type.
2. Select a data field to add the action to.
3. Use **URL Address** to specify the destination URL.
    
    The URL must start with one of the following prefixes: http, https, ftp, mailto, news, gopher, tsc, tsl, sms, or tel.
4. To create a dynamic URL, select data fields from **Insert Fields**.
    
    Each data field value is appended to the URL. For example, to take the user to details for a state.
    
    1. Add the action to the State field and enter a URL Address of https://en.wikipedia.org/wiki.
    2. Insert the State field from the visualization.
    3. When the user clicks on a state field with the value California, the dynamic URL generated is https://en.wikipedia.org/wiki/California.
5. To verify the URL works as expected, click **Test URL**.
6. Define the action label the user sees when they click on the field, for example, Open URL.

![The Navigate To configuration panel with URL settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_viz_navigate_action.png)