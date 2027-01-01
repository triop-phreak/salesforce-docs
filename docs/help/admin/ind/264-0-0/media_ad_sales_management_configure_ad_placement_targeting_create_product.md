---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5759c7aa51a41ca7a3b63a8b9eb020e55b520d1c1a98cafef32317613f435e1
title: Preset Targeting Values for Products in Ad Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_targeting_create_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting_create_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cce9b8bb08fc21cb014d189bc3b35930c2bfabb5d8252a932135feef0962790
description: Out of all the targeting values that an ad sales admin configures, a few values can be specific to a set of ad products or services. Ad sales admins can associate specific targeting values to their related media types, ad products or product classifications, and decide the preset targeting criteria. When a media planner or a sales rep adds an ad product to their media plan, the preset targeting criteria are automatically added for the ad product in the media plan. For example, the ad product for pre-roll videos can be associated with Interest segment values, such as gaming, cooking, or travel.
products:
  - Media
release: "264"
---
# Preset Targeting Values for Products in Ad Sales Management

Out of all the targeting values that an ad sales admin configures, a few values can be specific to a set of ad products or services. Ad sales admins can associate specific targeting values to their related media types, ad products or product classifications, and decide the preset targeting criteria. When a media planner or a sales rep adds an ad product to their media plan, the preset targeting criteria are automatically added for the ad product in the media plan. For example, the ad product for pre-roll videos can be associated with Interest segment values, such as gaming, cooking, or travel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Line items inherit targeting preset values from the media type or product classification only when preset values aren’t configured at the product level. If you configure preset values at the product level, the line item uses those values, and ignores the values at the product classification or media type levels. Populate preset values for product classification or media type only when you want to inherit the values from them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62997e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e65 ">To associated product classifications or products with targeting values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e65 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

Before you associate a product with a segment value, understand how each field in an Ad Product Default Target Value record enables you to meet your business requirements:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62997e98">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62997e101">Business Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e98 ">Ad Target Category</td>

            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e101 ">Select the targeting category that consists of the segment value, which must be
              associated with a product or a product classification.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e98 ">Target Category Segment</td>

            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e101 ">Select the targeting segment that consists of the value, which must be associated with
              a product or a product classification.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e98 ">Target Category Segment Value</td>

            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e101 ">Select the targeting segment value that must be associated with a product or a product
              classification.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e98 ">Product</td>

            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e101 ">Select the product that the selected segment value is a preset targeting option
              for.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e98 ">Product Classification</td>

            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e101 ">Select the product that the selected segment value is a preset targeting option
              for.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e98 ">Included</td>

            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e101 ">
              <p>Select if you want to the targeting criteria for the selected product or product
                classification include the selected segment value in the criteria.</p>
              <p>Here's how the preset
                targeting criteria look like if the selected segment is Interest and the selected segment
                value is Travel:</p>
              <ul>
                <li>Included is select: Interest includes Travel</li>

                <li>Included isn't selected: Interest excludes Travel</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e98 ">Editable</td>

            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e101 ">Select to make sure that the media planners and sales reps can view and select the
              segment value when configuring a dynamic targeting criteria for the product in a media
              proposal or a media plan.</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important

When configuring data in the Ad Product Default Target Value object, populate only one field—Product, Product Classification, or Media Type—and leave the other two blank. For example, to configure data for a product, enter the Product, but leave Product Classification and Media Type blank.

1. From the App Launcher, find and select **Ad Product Default Target Value**.
2. Click **New**.
3. Configure the ad product default target value.
4. Save your changes.

![Preset Targeting Values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Preset Targeting Values

The ad sales admin at Gotham Media has decided to add these preset targeting criteria for its ad product offerings:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62997e247">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62997e250">Category</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62997e253">Segment</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62997e256">Segment Value</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62997e259">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="5" style="vertical-align:top;" headers="d62997e247 d62997e250 d62997e253 d62997e256 d62997e259 ">Business requirement: The segment value named Travel
                  that's part of the Interests segment in the Demographic category must be preset for the
                  post-roll video as product. The targeting criteria must ensure that the Travel segment value
                  is included in the criteria and isn't available for media planners and sales reps to select
                  in their dynamic targeting criteria.</td>

              </tr>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e247 ">Post-roll video</td>

                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e250 ">Demographic</td>

                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e253 ">Interests</td>

                <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e256 ">Travel</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e259 ">
                  <ul>
                    <li>Product: Post-roll video</li>

                    <li>Ad Target Category: Demographic</li>

                    <li>Target Category Segment: Interests</li>

                    <li>Target Category Segment Value: Travel</li>

                    <li>Included: Selected</li>

                    <li>Editable: Deselected</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="5" style="vertical-align:top;" headers="d62997e247 d62997e250 d62997e253 d62997e256 d62997e259 ">Business requirement: The segment value named Travel
                  that's part of the Interests segment in the Demographic category must be preset for the
                  post-roll video as product. The targeting criteria must make sure that the Travel segment
                  value is excluded in the criteria and is available for media planners and sales reps to
                  select in their dynamic targeting criteria.</td>

              </tr>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e247 ">Post-roll video</td>

                <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e250 ">Demographic</td>

                <td data-label="Segment" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e253 ">Interests</td>

                <td data-label="Segment Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e256 ">Travel</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d62997e259 ">
                  <ul>
                    <li>Product: Post-roll video</li>

                    <li>Ad Target Category: Demographic</li>

                    <li>Target Category Segment: Interests</li>

                    <li>Target Category Segment Value: Travel</li>

                    <li>Included: Deselected</li>

                    <li>Editable: Selected</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>