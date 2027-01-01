---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fff22889db60f7e9a06ceb2b57a6bbf5035da89721859788bf868e26c2dabdc8
title: Optimize Media Plans for Elaborate Advertiser and Agency Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_partial_hydration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_partial_hydration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8767c683954f942b272a6d0d76662b9f4268b86801b9845a2f0e315e1454b097
description: Advertisers and agencies often have extremely complex or robust requirements for their advertisement campaigns. For example, ad placements in media plans that are targeted for large campaigns or long running campaigns can have nuanced targeting criteria and a large set of creative sizes. To ensure that media planners and sales reps are able to design elaborate ad placement configurations, create ad availability view configurations.
products:
  - Media
release: "264"
---
# Optimize Media Plans for Elaborate Advertiser and Agency Requirements

Advertisers and agencies often have extremely complex or robust requirements for their advertisement campaigns. For example, ad placements in media plans that are targeted for large campaigns or long running campaigns can have nuanced targeting criteria and a large set of creative sizes. To ensure that media planners and sales reps are able to design elaborate ad placement configurations, create ad availability view configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85625e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85625e65 ">To create an Ad Availability View Configuration record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85625e65 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

Here are the list of Ad Availability View Configuration records that admins must add:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85625e102">Business Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85625e105">Record Configuration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d85625e102 ">Enable media planners and sales reps to create media plans with more than 200
              placements</td>

            <td data-label="Record Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d85625e105 ">
              <ul>
                <li>Active: Selected</li>

                <li>Configuration Key: EnablePartialLineContextHydration</li>

                <li>Configuration Value: Yes</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d85625e102 ">
              <p>Enable tasks such as adding preset targeting criteria and default creatives for new ad
                placements to run asynchronously</p>
              <p style="margin-bottom:0;">When asynchronous processes are in progress for ad
                placements, those ad placements are disabled. Apart from asynchronous processes for new
                placements, ad placements are also disabled when asynchronous processes for bulk actions
                such as applying targeting templates and checking availability in external ad servers are
                in progress.</p>
            </td>

            <td data-label="Record Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d85625e105 ">
              <ul>
                <li>Active: Selected</li>

                <li>Configuration Key: EnableAsyncPostSave</li>

                <li>Configuration Value: Yes</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To learn about how Ad Availability View Configuration records work in Media Cloud, see [How Ad Availability View Configuration Records Work](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_learn.htm&language=en_US).

1. From the App Launcher, search and select **Ad Availability View Configuration**.
2. Click **New** and enter values for these fields based on the values in the preceding table:
    - Active
    - Configuration Key
    - Configuration Value
3. Save your changes.
4. Repeat steps 1 to 3 for the Ad Availability View Configuration records mentioned in the preceding table.