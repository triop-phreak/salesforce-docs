---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 177cd253b95103f4c7ac070e1c7b218d4667aa13ab5396f60ad6997e231d70c1
title: Embed Tableau Next Dashboards on a Lightning Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_tableau_next_embed_dashboard_lightning_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_tableau_next_embed_dashboard_lightning_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 945314c5741f3375b583adfea7c85e9d3973f58dfb6797a1d25f02d306643387
description: Add the Tableau Next Dashboard component to a Lightning record page or home page so field users can view and interact with dashboards in the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Embed Tableau Next Dashboards on a Lightning Page

Add the Tableau Next Dashboard component to a Lightning record page or home page so field users can view and interact with dashboards in the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70968e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70968e66 ">To configure Lightning pages in App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70968e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, complete the setup steps in [Embed Tableau Next in the Life Sciences Cloud mobile app](https://help.salesforce.com/s/articleView?id=ind.lsc_tableau_next_mobile_app_embed.htm&release=264.0.0&type=5 "The Life Sciences Cloud mobile app includes a dedicated tab for showing a list of the metrics that a user follows. Use the Tableau Next web app to design, create, and share metrics with users, which the users can then follow."). Create the Tableau Next assets that you want to embed in Tableau Next. These assets are available for selection in the component property panel.

1. From Setup, enter Lightning App Builder in the Quick Find box, and then select **Lightning App Builder**.
2. Open an existing Lightning record page or home page, or create one.
3. In the Components panel, scroll to the Standard section and locate **Tableau Next Dashboard**.
4. Drag **Tableau Next Dashboard** to the page canvas.
5. In the property panel, configure the component.
    1. For **Dashboard**, select the dashboard to display. This field is required.
    2. For **Height**, enter the height in pixels. This field is required.
    3. To hide the header bar on the dashboard tile, select **Hide Dashboard Header**.
    4. To add dashboard filters, expand **Set Dashboard Filters** and select **Add Filter**.
    5. To control which users see the component, expand **Set Component Visibility** and configure visibility rules.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note If the component fails to appear for some users, verify that the selected visibility criteria are supported. Certain criteria, such as profiles, might not work. If the visibility rules are correct and the component still fails to load, network connectivity or server issues can cause the problem.
6. Save and activate the page.
    
    The Tableau Next Dashboard component appears on the Lightning page. Field users can view the dashboard in the Life Sciences Cloud mobile app and tap dropdown menus to adjust what appears in the dashboard. If a field user doesn't have access to the component, the component is hidden on mobile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The **Open Dashboard** field in the property panel isn't used in the mobile app.

#### See Also

- [Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&language=en_US)
- [Visibility Rules on Lightning Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_visibility.htm&type=5&language=en_US)
- [Add a Tableau Next Visualization to a Lightning Page](https://help.salesforce.com/s/articleView?id=analytics.tua_embed_viz.htm&type=5&language=en_US)