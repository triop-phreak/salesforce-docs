---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 691cd94857b1b68aed5bf24476e750820f7ed8b46c6a1a6badcb720ddfc1b771
title: Build and Publish a Tableau Next Data App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_apps_build_publish_howto.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_build_publish_howto.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b2c9dee00dcdde5ea230eee6d59b7bd86092db3ea8926f53b3d88b12598fa3e
description: Build a Tableau Next Data App by describing your requirements to an AI client, such as Claude Desktop or Cursor. Preview and refine the app through conversation, and then publish it to a Tableau Next workspace.
products:
  - Tableau Next
release: "264"
---
# Build and Publish a Tableau Next Data App

Build a Tableau Next Data App by describing your requirements to an AI client, such as Claude Desktop or Cursor. Preview and refine the app through conversation, and then publish it to a Tableau Next workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36719e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36719e56 ">To build and publish Tableau Next Data Apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36719e56 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

Complete these steps in your AI client:

1. Select a medium-tier model for efficiency, such as Claude Sonnet 5.5 (medium effort) or ChatGPT 5.6 Sol.
2. Ask the AI client to connect to the Salesforce org where you have Tableau Next analyst permissions and that contains the data you want to analyze.
3. Describe the app you want to build, including the data to use, the business questions to answer, and the charts and interactions to include. Explicitly ask the AI client to build a Tableau Next Data App.
    
    For example:
    
    “Using the Sales Superstore semantic data model, build a Data App that shows key sales performance indicators by US region. Show the key takeaways for executives in an editorial style.”
    
    To provide a design reference, upload a PNG or PDF and ask the AI client to use it when building the app.
    
    You can link to records, reports, dashboards, and other Salesforce pages in the same org as your data app. To do so, ask the AI client to add a button or link that opens the page. Salesforce checks the viewer’s access when the page loads.
4. Review the app preview and ask the AI client to make changes until the app meets your requirements.
5. When you’re ready, ask the AI client to publish the app and specify the Tableau Next workspace where you want to publish it.
    
    If you’re using Claude and don’t have a workspace, Claude prompts you for a workspace name and creates the workspace.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Previewing an app doesn’t publish it. Ask the AI client to publish the app when you’re ready to share it.
6. Open the workspace in Tableau Next to view the published app.
    
    ![A dashboard created using Tableau Next Data App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/data_apps_dashboard.png)

#### See Also

- [Add a Tableau Next Data App to a Lightning Page](https://help.salesforce.com/s/articleView?id=analytics.tua_embed_data_apps.htm&language=en_US)