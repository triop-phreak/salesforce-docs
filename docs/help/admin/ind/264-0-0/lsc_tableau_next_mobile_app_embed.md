---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3001ec5d143c22ac19ec25f77bb3d071ed2d3acb1a8a49653a29f0a7a44f63aa
title: Embed Tableau Next in the Life Sciences Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_tableau_next_mobile_app_embed.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_tableau_next_mobile_app_embed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fda639540df8e869448232e780aade7a64fc851dd3e9cba2a78cd1f23bd7c25
description: The Life Sciences Cloud mobile app includes a dedicated tab for showing a list of the metrics that a user follows. Use the Tableau Next web app to design, create, and share metrics with users, which the users can then follow.
products:
  - Life Sciences
release: "264"
---
# Embed Tableau Next in the Life Sciences Cloud Mobile App

The Life Sciences Cloud mobile app includes a dedicated tab for showing a list of the metrics that a user follows. Use the Tableau Next web app to design, create, and share metrics with users, which the users can then follow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d168719e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168719e66 ">To use the Admin Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168719e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Tableau Next is a composable, AI-analytics platform that turns any type of data into actionable insights. Tableau Next depends on Data 360 and the Data 360 semantic layer. Use Data 360 or Tableau Next to design and use the semantic models used by Tableau Next. Perform all setup in Data 360 and Tableau Next for a user to view their metrics in the Life Sciences Cloud mobile app. You can base metrics on standard data objects Salesforce has in Data 360 or you can build custom DLO/DMOs.

To embed Tableau Next Metric, Visualization, and Dashboard components on Lightning record and home pages, see [Embed Tableau Next Metrics on a Lightning Page](https://help.salesforce.com/s/articleView?id=ind.lsc_tableau_next_embed_metric_lightning_page.htm&release=264.0.0&type=5 "Add the Tableau Next Metric component to a Lightning record page or home page so field users can view key metrics in the Life Sciences Cloud mobile app."), [Embed Tableau Next Visualizations on a Lightning Page](https://help.salesforce.com/s/articleView?id=ind.lsc_tableau_next_embed_visualization_lightning_page.htm&release=264.0.0&type=5 "Add the Tableau Next Visualization component to a Lightning record page or home page so field users can view charts and visualizations in the Life Sciences Cloud mobile app."), and [Embed Tableau Next Dashboards on a Lightning Page](https://help.salesforce.com/s/articleView?id=ind.lsc_tableau_next_embed_dashboard_lightning_page.htm&release=264.0.0&type=5 "Add the Tableau Next Dashboard component to a Lightning record page or home page so field users can view and interact with dashboards in the Life Sciences Cloud mobile app.").

#### See Also

- [Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&language=en_US)
- [Set Up Data 360 for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_setup_dc.htm&language=en_US)
- [Stay Informed With ‌Tableau Next Mobile Overview](https://developer.salesforce.com/docs/atlas.en-us.258.0.life_sciences_dev_guide.meta/life_sciences_dev_guide/meta_lifesciconfigcategory.htm)

## Set Up a Dedicated Tab for User Metrics

Use the Mobile UI Settings tile in the Admin Console to set up a tab for user metrics in the mobile app.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Mobile**, and then select **UI Settings**.
3. Click **New**.
4. For Label, enter a display name for the tab. For example, enter Tableau or Tableau Next.
5. For Name, enter a unique API name for the tab. This mobile app doesn’t use this setting.
6. For Mobile UI Type, select **Tab**.
7. For Tab Name, enter a value for the name of the navigation tab and the page heading. For example, enter Test Tableau. You can also enter a subheading for the page. For example, enter Followed Metrics. The tab name is the key metadata for the mobile app to find the related custom label to render translations.
8. Select the profiles to which you want to assign this custom tab.
9. Select **Is Active** to make the tab available in the mobile app.
10. Save your changes.

Here’s an example of the UI settings filled in.

![Example of the UI Settings for embedding Tableau in the mobile app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_tableau_next_mobile_settings.png)

Here’s how the example appears in the mobile app.

![Example of the Tableau tab in the mobile app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_tableau_next_mobile_app_example.png)

## Create a Custom Label for Multi-Language Deployments

Use custom labels for multi-language deployments. Create a custom label for the navigation tab name and the branding heading and subheading. For single language deployments, enter a hard-coded value in the language of all users in the Label field on the UI Settings page.

The custom label that you create is a separate custom label from the existing Tableau-managed custom label, which belongs to the Global category. The managed custom label doesn’t apply to this feature.

1. From Setup, use the Quick Find box to find and select **Custom Labels**.
2. Click **New**, and enter data in these fields.
    1. For Short Description, enter Tableau.
    2. For Name, enter a unique name.
    3. For Categories, enter tabs (all lowercase).
    4. For Value, enter any value in the default language.
    5. Save your changes.
3. Under the Translations heading for the custom label, click **New** to create translations for languages as needed.
4. Find and edit the Followed Metrics managed custom label.
    1. Click **New Local Translations / Overrides** to create or override translations for languages as needed. Local translations override packaged translations.
    2. For each local translation or override, select a language and enter the translation text, then save your changes.

Here’s an example of a saved custom label.

![Custom Label for Multi-Language Deployments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_tableau_next_custom_label_saved.png)