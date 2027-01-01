---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b603575e90559da534f2300b09a680e29fa661f87f4e74d0b9ced1dd135c6db7
title: Explore Line Item Configuration Panel in Media Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_plan_panel_explore.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cc34117934ab10ddd0c604451b149e6ee88e0878914e91a5b16c8b285d7b37f
description: The Line Item Configuration panel in a media plan enables media planners to manage the configuration of ad placements and services that are part of the media plan. The panel consists of a set of tabs such as Line Item Details, Delivery, and Attribute. Each tab enables the media planner to configure a specific aspect of ad placements and services.
products:
  - Media
release: "264"
---
# Explore Line Item Configuration Panel in Media Plans

The Line Item Configuration panel in a media plan enables media planners to manage the configuration of ad placements and services that are part of the media plan. The panel consists of a set of tabs such as Line Item Details, Delivery, and Attribute. Each tab enables the media planner to configure a specific aspect of ad placements and services.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip Advertising Sales Management provides a set of tabs by default on the Line Item Configuration panel. Based on the requirements of media planners and sales reps, the admin can add custom tabs to the panel. See [Line Item Panel Tab Customizations](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_plan.htm&release=264.0.0&type=5).

If the admin has used the reference decision tables to configure the Line Item Configuration panel, then here are the list of tabs that are available for ad placements and services:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56470e48">Product Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56470e51">Tabs Available</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d56470e48 ">Simple ad placements</td>

            <td data-label="Tabs Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d56470e51 ">
              <ul>
                <li>Line Item Details</li>

                <li>Delivery</li>

                <li>Attribute</li>

                <li>Ad Spaces and Creatives</li>

                <li>Targeting</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d56470e48 ">Bundled ad placements</td>

            <td data-label="Tabs Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d56470e51 ">
              <ul>
                <li>Line Item Details</li>

                <li>Bundle Items</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d56470e48 ">Services</td>

            <td data-label="Tabs Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d56470e51 ">
              <ul>
                <li>Line Item Details</li>

                <li>Attribute</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Auto Save in the Media Plan Side Panel

To avoid losing your updates when you work in the media plan side panel, Salesforce uses auto save to protect your changes. If you have unsaved changes and attempt to close the side panel, Salesforce displays a confirmation dialog.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note While Salesforce automatically saves configuration changes as you navigate between most tabs, this auto-save behavior excludes the Targeting tab and any custom tabs. To save data, make sure that you manually save your progress before switching away from these specific tabs.

To use this feature, enable it on the Ad Availability View Configuration record. For information, see [Media Plan Customizations with Ad Availability View Configuration](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_plan.htm&release=264.0.0&type=5 "Media planners and sales reps create media plans to manage the complete quoting process for media campaigns of advertisers. Admins can customize various media plan aspects to customize media plans based on the company's unique quoting process requirements.").

- **[Line Item Tab of Line Item Configuration Panel](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_details.htm&release=264.0.0&type=5)**  
    On the Line Item tab, media planners can configure primary details and price of ad placements and services. The options that are available on the tab for pricing vary based on whether the line item is an ad placement or a service.
- **[Delivery Tab of Line Item Configuration Panel](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_delivery.htm&release=264.0.0&type=5)**  
    On the Delivery tab, media planners can configure the various details about how ad placements are served on the media properties of the publisher. The Delivery tab isn't applicable for ad placement bundles' root products and services.
- **[Attribute Tab of Line Item Configuration Panel](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_attribute.htm&release=264.0.0&type=5)**  
    On the Attribute tab, media planners can view the preset attributes and configure the attributes that are available for media planners to set for an ad placement.
- **[Ad Spaces and Creatives Tab of Line Item Configuration Panel](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_creative.htm&release=264.0.0&type=5)**  
    On the Ad Spaces and Creatives tab, media planners can select the ad spaces where ad placements are planned to be served. Along with the ad space, the media planner can also select the creative sizes for the ad placements. The Ad Spaces and Creatives tab isn't applicable for ad placement bundles and services.
- **[Targeting Tab of Line Item Configuration Panel](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_targeting.htm&release=264.0.0&type=5)**  
    On the Targeting tab, media planners can configure the targeting criteria for ad placements. The Targeting tab also displays the preset targeting criteria for ad placements that the ad sales admin has configured.
- **[Bundle Items Tab of Line Item Configuration Panel](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_bundle.htm&release=264.0.0&type=5)**  
    On the Bundle Items tab, media planners can choose the simple ad placements and the ad placement bundles that they want to include in media plans. For example, if bundle consists of three simple ad placements and two ad placement bundles, media planners can choose to include only two simple products and one ad placement bundle in the media plan.
- **[Instant Pricing Quick Action on Line Item Configuration Panel](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_instant_pricing.htm&release=264.0.0&type=5)**  
    Media planners can instantly review how their changes to ad placement configurations impact the price of placements. The Instant Pricing quick action automatically executes the ad sales pricing procedure with the latest placement configuration and updates placement prices on the Line Item Configuration panel. Before saving their latest configuration changes, media planners can view the updated price of the placement and then save their changes.