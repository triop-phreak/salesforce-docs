---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7709e327d0ef930e321f7991f212915dd5a219d5b84a5647bc338344e0d90f74
title: Add a Tableau Next Data App to a Lightning Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_embed_data_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_embed_data_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f93ec92133b11eccf87fab10a6c3808cd7e89b036947e2854737316001c519ce
description: Integrate Tableau Next Data Apps into Lightning pages so users can explore data and answer business questions in their workflows. To embed a Tableau Next Data App component in the page, follow these steps.
products:
  - Tableau Next
release: "264"
---
# Add a Tableau Next Data App to a Lightning Page

Integrate Tableau Next Data Apps into Lightning pages so users can explore data and answer business questions in their workflows. To embed a Tableau Next Data App component in the page, follow these steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7846e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7846e54 ">To access Tableau Next components in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7846e54 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. On the Lightning Home or record page where you want to embed a data app, click the Setup icon and select **Edit Page**.
    
    If you have multiple page layouts, open Lightning App Builder in Setup to see the list of layouts. Click **Edit** for the page layout you want to update.
2. From the Lightning App Builder component palette, drag the Data App component onto the page.
3. In the component properties panel, configure the data app.
    1. From the dropdown list, select **Data App** to embed it.
    2. Set the data app’s height in pixels.
    3. To apply filters to the data app, click **Add Filter**.
        
        Use the filter builder to select the data model, field, filter values, and operator. On a record page, you can select **Record Value** or **Static Value** as the filter value type.
    4. To control when the component appears, add filters in **Set Component Visibility**.
        
        For more information, see [Visibility Rules on Lightning Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_visibility.htm&language=en_US).

After you embed the component, save and activate your Lightning page. For more information, see [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US).