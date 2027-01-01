---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9343fd825b924aaf0d5f8e29f65e16f391a7568de2b108548cce9d3cfff4fec1
title: Add a Salesforce Action to a Visualization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_viz_salesforce_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_viz_salesforce_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62fc4e79a3ffcddf270983c063e8b545f2721fcaf8b9874541b4369de0f3f3cd
description: Add a Salesforce action to your Tableau Next visualization. Users can invoke these actions to create, update, and interact with Salesforce records. For example, add actions so users can create cases, update accounts, or post to Chatter.
products:
  - Tableau Next
release: "264"
---
# Add a Salesforce Action to a Visualization

Add a Salesforce action to your Tableau Next visualization. Users can invoke these actions to create, update, and interact with Salesforce records. For example, add actions so users can create cases, update accounts, or post to Chatter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59312e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59312e54 ">To edit Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59312e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

For more information on available actions or create your own actions, see [Object-Specific Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview_object_specific.htm&language=en_US) and [Global Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview_global.htm&language=en_US).

1. Select **Salesforce Action** as the action type.
2. Select a data field to add the action to.
3. Select the record ID to run the action on.
    
    This value is the primary ID for the record type. In Spring '25, the record ID must be part of the visualization.
4. Select up to 5 actions to add to the field.
    
    These actions appear as menu selections when you select the field.

![The Salesforce Action configuration panel with data and action settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_viz_salesforce_action.png)

The Open Record action supports multi-org environments. When records with identical names exist across different data sources, users select the specific record they want, and it opens in its source org.