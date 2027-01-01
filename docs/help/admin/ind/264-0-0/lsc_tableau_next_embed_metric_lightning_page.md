---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e16a0932e64c952a057c34d0455ae5ad6d28e0947b8c83e38581d342026b9af
title: Embed Tableau Next Metrics on a Lightning Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_tableau_next_embed_metric_lightning_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_tableau_next_embed_metric_lightning_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f008ab17f42a51ee8542e9de2a61769718ba97dee4dd1cee4a1e9caea9e956d7
description: Add the Tableau Next Metric component to a Lightning record page or home page so field users can view key metrics in the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Embed Tableau Next Metrics on a Lightning Page

Add the Tableau Next Metric component to a Lightning record page or home page so field users can view key metrics in the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69251e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69251e66 ">To configure Lightning pages in App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69251e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, complete the setup steps in [Embed Tableau Next in the Life Sciences Cloud mobile app](https://help.salesforce.com/s/articleView?id=ind.lsc_tableau_next_mobile_app_embed.htm&release=264.0.0&type=5 "The Life Sciences Cloud mobile app includes a dedicated tab for showing a list of the metrics that a user follows. Use the Tableau Next web app to design, create, and share metrics with users, which the users can then follow."). Create the Tableau Next assets that you want to embed in Tableau Next. These assets are available for selection in the component property panel.

1. From Setup, enter Lightning App Builder in the Quick Find box, and then select **Lightning App Builder**.
2. Open an existing Lightning record page or home page, or create one.
3. In the Components panel, scroll to the Standard section and locate **Tableau Next Metric**.
4. Drag **Tableau Next Metric** to the page canvas.
5. In the property panel, configure the component.
    1. For **Semantic Model**, select the semantic model to use. This field is required.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note A semantic model is the structured business layer of data objects, relationships, and measures that the component's metrics are built on. The metrics available for selection depend on the semantic model you select.
    2. For **Metric**, select the metric to display. This field is required.
    3. To control what appears on the metric tile, select any of the following checkboxes.
        
        - **Show Applied Filters**
        - **Show Period Over Period Change**
        - **Show Insight Summary**
        - **Show Chart**
    4. To add filters, expand **Set Metric Filters** and select **Add Filter**.
    5. To control which users see the component, expand **Set Component Visibility** and configure visibility rules.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note If the component fails to appear for some users, verify that the selected visibility criteria are supported. Certain criteria, such as profiles, might not work. If the visibility rules are correct and the component still fails to load, network connectivity or server issues can cause the problem.
6. Save and activate the page.
    
    The Tableau Next Metric component appears on the Lightning page. Field users can view the metric in the Life Sciences Cloud mobile app and tap a data point to see detailed values. If a field user doesn't have access to the component, the component is hidden on mobile.

#### See Also

- [Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&language=en_US)
- [Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5&language=en_US)
- [Visibility Rules on Lightning Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_visibility.htm&type=5&language=en_US)
- [Add a Tableau Next Visualization to a Lightning Page](https://help.salesforce.com/s/articleView?id=analytics.tua_embed_viz.htm&type=5&language=en_US)