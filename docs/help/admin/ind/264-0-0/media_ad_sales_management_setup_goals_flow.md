---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61b1c9017771ce4688b2291d96870efe6b10995bdafc9b2a75035dc026c7e679
title: Enable Media Planners and Sales Reps to Decide Ad Placement Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_goals_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_goals_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e00b396480551d1241b6a74194fd3baff826853164b2ce9da2121648e5290b4
description: Media planners and sales reps can add the percentage or count of impressions or clicks that are intended to be generated for an ad placement in a media plan. The intended impressions or clicks for an ad placement is known as the goal of the ad placement. The type of goal that media planners and sales reps can specify for an ad placement depends factors such as the ad placement's product classification, pricing model, and sponsorship type. Advertising Sales Management provides a preconfigured flow that automatically decides the type of goal that can be added for an ad placement based on the ad placement's configuration. Admins can either override and update the preconfigured flow or create a flow based on the company's goal types.
products:
  - Media
release: "264"
---
# Enable Media Planners and Sales Reps to Decide Ad Placement Goals

Media planners and sales reps can add the percentage or count of impressions or clicks that are intended to be generated for an ad placement in a media plan. The intended impressions or clicks for an ad placement is known as the goal of the ad placement. The type of goal that media planners and sales reps can specify for an ad placement depends factors such as the ad placement's product classification, pricing model, and sponsorship type. Advertising Sales Management provides a preconfigured flow that automatically decides the type of goal that can be added for an ad placement based on the ad placement's configuration. Admins can either override and update the preconfigured flow or create a flow based on the company's goal types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91135e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e62 ">To edit or update flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e62 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

Here's how the preconfigured Set Ad Quote Line Goals flow decides the goal type for an ad placement based on the ad placement's configuration:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91135e99">Ad Placement Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91135e102">Goal Unit Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91135e105">Available Action on Media Plan</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Ad Placement Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e99 ">
              <ul>
                <li>Product Classification: Display</li>

                <li>Sponsorship Type: Standard</li>

                <li>Pricing Model: CPM</li>

              </ul>
            </td>

            <td data-label="Goal Unit Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e102 ">Impressions</td>

            <td data-label="Available Action on Media Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e105 ">Media planners or sales rep can enter the number of impressions that are intended to
              be served for the ad placement.</td>

          </tr>
          <tr class="">
            <td data-label="Ad Placement Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e99 ">
              <ul>
                <li>Product Classification: Display</li>

                <li>Sponsorship Type: Standard</li>

                <li>Pricing Model: CPC</li>

              </ul>
            </td>

            <td data-label="Goal Unit Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e102 ">Clicks</td>

            <td data-label="Available Action on Media Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e105 ">Media planners or sales rep can enter the number of clicks that are intended to be
              served for the ad placement.</td>

          </tr>
          <tr class="">
            <td data-label="Ad Placement Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e99 ">
              <ul>
                <li>Product Classification: Display</li>

                <li>Sponsorship Type: Sponsorship</li>

                <li>Pricing Model: CPC OR CPM OR CPD</li>

              </ul>
            </td>

            <td data-label="Goal Unit Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e102 ">Impressions</td>

            <td data-label="Available Action on Media Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e105 ">Media planners or sales rep can enter the percentage of impressions that are intended
              to be served for the ad placement.</td>

          </tr>
          <tr class="">
            <td data-label="Ad Placement Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e99 ">
              <ul>
                <li>Product Classification: Video OR Audio</li>

                <li>Sponsorship Type: Network [Remnant inventory]</li>

                <li>Pricing Model: CPC OR CPM OR CPD</li>

              </ul>
            </td>

            <td data-label="Goal Unit Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e102 ">Impressions</td>

            <td data-label="Available Action on Media Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e105 ">Media planners or sales rep can enter the percentage of impressions that are intended
              to be served for the ad placement.</td>

          </tr>
          <tr class="">
            <td data-label="Ad Placement Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e99 ">
              <ul>
                <li>Product Classification: Display</li>

                <li>Sponsorship Type: Standard</li>

                <li>Pricing Model: CPM</li>

              </ul>
            </td>

            <td data-label="Goal Unit Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e102 ">Impressions</td>

            <td data-label="Available Action on Media Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e105 ">Media planners or sales rep can enter the number of impressions that are intended to
              be served for the ad placement.</td>

          </tr>
          <tr class="">
            <td data-label="Ad Placement Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e99 ">
              <ul>
                <li>Product Classification: Display</li>

                <li>Sponsorship Type: Preferred</li>

                <li>Pricing Model: CPM</li>

              </ul>
            </td>

            <td data-label="Goal Unit Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e102 ">Impressions</td>

            <td data-label="Available Action on Media Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e105 ">Media planners or sales rep can enter the number of impressions that are intended to
              be served for the ad placement.</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important For the User Engagement Goal Unit Type field on both the Ad Order Item and Ad Quote Line objects, use the uppercase API value names, for example, CLICKS and IMPRESSIONS.

The flow is launched when a media planner or sales rep edits the delivery settings of an ad placement. The flow decides the ad placement's goal unit type and the available action for the media planner or sales rep based on the ad placement configuration. If the ad placement configuration doesn't exactly match the match any of the preceding configurations, then the media planners and sales reps can't specify the goal for the ad placement.

To get the configuration and to set the goal unit type and available action of an ad placement, the flow uses a set of Variable type resources. A set of input variables store an ad placement configuration value that's passed on to the flow then the flow is launched in context for an ad placement. And a set of output variable pass on the ad placement's goal unit type back to the media plan. Here are the list of variables:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91135e279">Variable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91135e282">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91135e285">Configuration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e279 ">adQuoteLineSponsorshipType</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e282 ">Stores the sponsorship type of the ad placement.</td>

            <td data-label="Configuration" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d91135e285 ">
              <ul>
                <li>Data Type: Text</li>

                <li>Available for input: Selected</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e279 ">adQuoteLinePricingModel</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e282 ">Stores the pricing model of the ad placement.</td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e279 ">productClassification</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e282 ">Stores the ID of the product classification used to create the ad placement's
              product.</td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e279 ">adQuoteLineId</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e282 ">Stores the ID of the ad placement for which flow is launched.</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e285 ">
              <ul>
                <li>Data Type: Text</li>

                <li>Available for input: Selected</li>

                <li>Available for output: Selected</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e279 ">adQuoteLineGoalFieldValues</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e282 ">Stores a JSON that decides the goal unit type and the action available for the ad
              placement on the media plan.</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d91135e285 ">
              <ul>
                <li>Data Type: Text</li>

                <li>Available for output: Selected</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Advertising Sales Management supports the CPM and CPC pricing models by default. If your company uses pricing models such as CPD or CPA, then the admin and the ad sales admin must configure the required setup. To learn about required setup for the CPA pricing model, see [Customize Advertising Sales Management for the CPA Pricing Model](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_pricing_model.htm&release=264.0.0&type=5 "Advertising Sales Management supports the CPM and CPC pricing models by default. If your company also uses pricing models such as CPA and CPD, admins can configure the required to records to support the other pricing models of your company. This example walks your through the configuration of the CPA pricing model.").

#### See Also

- [_Salesforce Help_: Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)

## Use the Preconfigured Flow for Ad Placement Goals

If you want to use the preconfigured Set Ad Quote Line Goals flow without any changes, ensure that the flow is active from the Flows in Setup. Or, you can override the preconfigured flow to create another flow. You can customize the new flow based on your company's ad placement goal requirements. But you can't remove the variables that store information about the ad placement configuration and set the goal unit type and available action for the ad placement.

## Create a Custom Flow for Ad Placement Goals

If the preconfigured flow doesn't work, then you can create a flow from scratch. To ensure that the custom flow is launched when media planners and sales reps try to edit the goal of an ad placement in a media plan, you must ensure that the flow contains a specific set of variable and you must add an Ad Availability View Configuration record that to launch the flow from media plans.

1. Create an Autolaunched flow and ensure that the input and output variables from the preconfigured Set Ad Quote Line Goals flow are also available in the custom flow.
2. Save and activate the flow.
3. From the App Launcher, find and select **Ad Availability View Configurations**.
4. Click **New** and enter these details:
    - Name: Enter a name that uniquely identifies that the configuration is for Ad Placement Goals in a media plan.
    - Configuration Type: Tab
    - Is Active: Selected
    - Configuration Key: SetAdQuoteLineGoalsFlow
    - Configuration Value: The API name of the flow that you activated.
    - Usage Type: None
5. Save your changes.

After you save the Ad Availability View Configuration record, the custom flow that you created is automatically launched to get the goal details of ad placements in media plans.

## Resolve Ad Placement Creation Errors

An internal error occurs when you create an ad placement from the Ad Placement tab on a quote record. This error occurs because ad placement creation now routes users without Linear Media Settings to the Discover Media Products flow. The mandatory Media Type selection page in this new flow triggers the error.

To restore the original behavior, update the new flow.

1. From Setup, in the Quick Find box, enter Flows, and then select it.
2. Open the Discover Media Products flow.
3. Remove the **SelectMediaType1** (Media Type Selection) page.
4. Save and activate the flow.