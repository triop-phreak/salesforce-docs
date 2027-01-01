---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a7dd232aaee8f0b518ff9b3207cca23ffdf5cc123392ddb751ac2cc2e162302
title: Copy Tableau Next Component Code for Embedding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_embed_external_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_embed_external_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e6cd3d5e4d56205183125e83e6a70c5895ddf836f166092ffb0e5802e941bd4
description: Tableau Next provides a quick start for embedding code directly from your dashboard, visualization, or metric. The embed feature creates JavaScript component code for your selected asset, that you can copy and use in your web app.
products:
  - Tableau Next
release: "264"
---
# Copy Tableau Next Component Code for Embedding

Tableau Next provides a quick start for embedding code directly from your dashboard, visualization, or metric. The embed feature creates JavaScript component code for your selected asset, that you can copy and use in your web app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18450e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18450e54 ">To access Tableau Next assets in Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18450e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

To embed Tableau Next components, an External Client App (ECA) for authentication is required and the Tableau Next Embedding SDK must be installed in your web app. For more information on ECA setup and SDK usage, see the [Tableau Next Embedding SDK](https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-overview.html) developer guide.

1. Open your dashboard, visualization, or metric in Tableau Next, click **Share**, and select the Embed tab.
2. To copy the code snippet for use in your web app, click **Copy Embed Code**.
    
    ![The embed window with generated Tableau Next dashboard code.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_embed_tab.png)
    
    This snippet has placeholders for the AUTH\_CREDENTIAL and SDK\_SOURCE values. These placeholders must be replaced with actual values after you copy the code to your web app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note If you have any filters applied to your dashboard, visualization, or metric, they're present in the code snippet. In Winter ‘26, these filters aren’t supported. Adding and using filters must be done programmatically in your web app code.