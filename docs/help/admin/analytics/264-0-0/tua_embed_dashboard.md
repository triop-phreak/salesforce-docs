---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75c2e2d2bb10826b54c4c9bed70ec3bb10ef51ae9b1f717460b4763116789fd3
title: Add a Tableau Next Dashboard to a Lightning Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_embed_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_embed_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c075d51475916a66277e45b03b42fc17e2cca04eabfb75804cd54db9e480f7e8
description: Integrate your Tableau Next dashboards into Lightning pages to surface key insights into user workflows. To embed a dashboard component in the page, follow these steps.
products:
  - Tableau Next
release: "264"
---
# Add a Tableau Next Dashboard to a Lightning Page

Integrate your Tableau Next dashboards into Lightning pages to surface key insights into user workflows. To embed a dashboard component in the page, follow these steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33351e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33351e54 ">To access Tableau Next components in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33351e54 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. On the Lightning home or record page you want to embed a dashboard in, click the Setup icon and select **Edit Page**.
    
    If you have multiple page layouts, open the Lightning App Builder in Setup to see the list of page layouts. Click **Edit** for the page layout you want to update.
2. From the Lightning App Builder component palette, select **Tableau Next Dashboard** and drag the component onto the page.
    
    ![Selecting the Tableau Next Dashboard component from the Lightning App Builder component palette.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_embed_dashboard_lab.png)
3. In the component properties panel, configure these properties
    1. Use the dashboard dropdown list to select the dashboard to embed.
    2. If you don't want the dashboard title and action buttons to show, click **Hide Dashboard Header**.
    3. To apply filters to the dashboard, click **Add Filter**.
        
        Use the filter builder to select the data model, the field, the filter values, and the operator. You can also select **Record Value** or **Static Value** as the filter value type on a record page. For more information on filter values, see [Filter Values for Embedded Visualizations, Dashboards, and Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_embed_filter_values.htm&release=264.0.0&type=5 "Create filters for embedded Tableau Next visualizations, dashboards, and metrics with the filter builder to show relevant embedded content. You can use the builder to set dynamic or static values in the filter when the visualization, dashboard, or metric renders. On a record page, you can also base filter values on the page context, such as account ID, or specify static values so that the embedded content shows only relevant data.").
    4. To control the component visibility, add filters in Set Component Visibility. For more information, see [Visibility Rules on Lightning Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_visibility.htm&language=en_US).

After you embed your component, save and activate your Lightning page. For more information on page activation, see [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US).

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US)