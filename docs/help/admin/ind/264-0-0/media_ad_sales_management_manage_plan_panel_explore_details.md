---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81e1502d61c88aef005e4d961f514bd2844d629b7f33881728357ad1df9f9b8b
title: Line Item Tab of Line Item Configuration Panel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_plan_panel_explore_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9861b0be71d578b7e5201b39fa4a7d70b6309c0403768dd00493f5dcc285e912
description: On the Line Item tab, media planners can configure primary details and price of ad placements and services. The options that are available on the tab for pricing vary based on whether the line item is an ad placement or a service.
products:
  - Media
release: "264"
---
# Line Item Tab of Line Item Configuration Panel

On the Line Item tab, media planners can configure primary details and price of ad placements and services. The options that are available on the tab for pricing vary based on whether the line item is an ad placement or a service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Line Item Tab View for Ad Placements

The Line Item tab is applicable for simple ad placements that aren't part of a bundle, simple ad placements that are part of a bundle, and ad placement bundles. Media planners can configure the primary information and the pricing details of simple ad placements and ad placement bundles.

![Line Item tab on the Line Item Configuration panel of media plans for ad placements.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_plan_line_item_tab.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73232e75">Callout</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73232e78">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d73232e75 ">1</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73232e78 ">The Enter Budget to Calculate Units toggle enables media planners to choose whether
              they want to enter a budget and then let the budget, the pricing model, the pricing
              model-based unit of measure, and offer price decide the number of units of the ad placement
              to quote. Or whether to enter the impression count and then let the impression count, the
              pricing model, the pricing model-based unit measure, and the offer price decide the budget
              of the ad placement in the quote.</td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d73232e75 ">2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73232e78 ">The Details section enables media planners to decide the duration for which the ad
              placement is proposed to be served on the publisher's media properties. This section also
              displays information retrieved from the publisher's external ad server instance such as
              available units and total units.</td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d73232e75 ">3</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73232e78 ">
              <p>The Price section enables media planners to:</p>
              <ul>
                <li>Select the pricing model of the ad placement<p>The pricing model automatically decides
                    the unit of measure for the ad placement.</p>
                </li>

                <li>Enter pricing details such as revised price, discount amount of percentage, ad server
                  fees</li>

                <li>Select the booking type</li>

              </ul>
              <p>If a media planner enters a revised price, then the base rate of the ad placement
                from the company's price book is no longer considered and the price of the ad placement is
                calculated based on the revised price.</p>
              <p style="margin-bottom:0;">If media planners turn on Enter Budget to
                Calculate Units, then media planners can enter a budget. When turned off, media planners
                can enter the unit count.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Line Item Tab View for Services

![Line Item tab on the Line Item Configuration panel of media plans for services.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_plan_line_item_tab_service.png)

For services such as production changes or creative design charges, media planners can update the pricing, discounts, and units. The option for a pricing model isn't available because the price for services aren't typically governed by a pricing model.

## Possible Customizations of the Line Item Details Tab

The admin can customize the fields that are available on the Line Item Details tab and the behavior of the fields on the tab based on the requirements of media planners. Also, admins can configure processes that run before or after media planners save their line item tab configurations.

For example, if the admin can configured the reference decision tables to drive the behavior of the Line Item Details tab, then the media planners can't view pricing related fields such as Revised Price, Discount Amount, and Discount Percentage. To learn about the customization options available, see [Customizations in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization.htm&release=264.0.0&type=5 "The Media Ad Sales Management app is a one-stop shop where ad sales admins, media planners, and sales reps can complete their one-time or everyday tasks related to configuring targeting options, managing opportunities, media proposals, media plans, and converting media plans to orders. Admins can customize the Media Ad Sales Management app based on the typical ways in which the company’s ad sales admins, media planners, and sales reps are most likely to interact with the app.").