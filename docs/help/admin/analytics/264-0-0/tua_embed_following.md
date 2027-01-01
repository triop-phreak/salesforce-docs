---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7d7191d8bc04eae6a840e32ad5f460b7d0a0c64ebad72477b0988bc2729ff5f
title: Add a Personalized View of Metrics That a User Follows with the Tableau Next Following Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_embed_following.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_embed_following.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d60dcb2e1ccf24800b2a1f3531056785dda33ebb1286e771876718f1e5d7688b
description: See Tableau Next metrics that you follow directly in Salesforce Lightning pages, and view data insights at a glance without switching context. When an admin adds the Tableau Next following component into a Lightning page, users see a personalized view of the Tableau Next metrics that they follow. Admins can also add suggested Tableau Next metrics that they think users might also want to follow.
products:
  - Tableau Next
release: "264"
---
# Add a Personalized View of Metrics That a User Follows with the Tableau Next Following Component

See Tableau Next metrics that you follow directly in Salesforce Lightning pages, and view data insights at a glance without switching context. When an admin adds the Tableau Next following component into a Lightning page, users see a personalized view of the Tableau Next metrics that they follow. Admins can also add suggested Tableau Next metrics that they think users might also want to follow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31218e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31218e56 ">To create and edit Tableau Next metrics and access Tableau Next components in
              Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31218e56 ">Tableau Next Analyst permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31218e56 ">OR</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31218e56 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31218e56 ">To create and edit Tableau Next metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31218e56 ">Tableau Next Analyst permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31218e56 ">To access Lightning App Builder to embed metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31218e56 ">Customize Application user permission</td>

          </tr>
        </tbody>
      </table>

1. On the Lightning home or record page that you want to embed the following component in, click the Setup icon (gear).
2. Select **Edit Page**.
3. If you have multiple page layouts, open the Lightning App Builder in Setup to see the list of page layouts. Click Edit for the page layout you want to update.
4. From the Lightning App builder component palette, search for the **Tableau Next Following** component.
5. Click and drag the Tableau Next Following component where you want it to appear on the page. Or select where on the page you want to insert the component, and then choose the Tableau Next Following component.
6. Optionally, you can configure the size and other settings for the component properties panel.
7. Also optionally, add suggested metrics by selecting **Add Metric**. Or add filters by selecting **Add Filter**.

After you embed your component, save and activate your Lightning page. For more information on page activation, see [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US). When users open the Lightning page, they see the metrics that they follow. And they see suggested metrics under the **Suggested for you** tab, if you added them.