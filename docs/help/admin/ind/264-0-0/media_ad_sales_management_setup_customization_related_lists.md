---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fcdc12eac263d91298816b3eb83dbb25546c841e294442321afc9216f1a0969
title: Related List Customizations for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f852e06a2f4cad71f9a528b39c9521299f46b0dbc48914f8ca2812ec013301a4
description: When media planners or sales reps configure a media proposal or a media plan, the configurations are saved across multiple records in Salesforce. When a media plan is converted to an order, a set of records are created to save the ad sales specific configurations of the order. Admins can add related lists to object page layouts to enable media planners, sales reps, and ad operations specialists to navigate across records easily.
products:
  - Media
release: "264"
---
# Related List Customizations for Advertising Sales Management

When media planners or sales reps configure a media proposal or a media plan, the configurations are saved across multiple records in Salesforce. When a media plan is converted to an order, a set of records are created to save the ad sales specific configurations of the order. Admins can add related lists to object page layouts to enable media planners, sales reps, and ad operations specialists to navigate across records easily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

Here are the list of related lists that you can add to object page layouts:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79770e63">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79770e66">Related List to Add</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79770e69">Use</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e63 ">Quote</td>

            <td data-label="Related List to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e66 ">Ad Quotes</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e69 ">Ad quotes contain the media proposal or media plan-specific information such as start
              and end dates, budget, and media type.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e63 ">Ad Quote Line</td>

            <td data-label="Related List to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e66 ">Ad Quote Line Creative Size Types</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e69 ">Ad quote line creative size types contains the details of the creative size types
              associated with an ad placement in a media plan.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e63 ">Order</td>

            <td data-label="Related List to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e66 ">Ad Order Items</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e69 ">Ad order items contains the details of the ad placements that are part of an
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e63 ">Ad Order Item</td>

            <td data-label="Related List to Add" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e66 ">
              <ul>
                <li>Ad Order Item Ad Sapce Specs</li>

                <li>Ad Order Item Creative Size Types</li>

                <li>Ad Order Item Delivery Frequencies</li>

                <li>Ad Order Item Delivery Schedules</li>

                <li>Ad Order Line Hiatuses</li>

                <li>Ad Order Line Target Expressions</li>

                <li>Ad Order Line Target Values</li>

              </ul>
            </td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e69 ">Related objects of Ad Order Item contain details of the configuration of each ad
              placement in an order.</td>

          </tr>
        </tbody>
      </table>

If you can't find a default page layout for the Ad Order Item object, you need to create a page layout first and then add the related lists to the page layout.