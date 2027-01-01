---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f45fb7ab7e4abf0213e0a57a2567cf81f09c8f957aed921a6643b1051c89638
title: Design of Flows Run After Saving Ad Placement Configuration in Media Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_flow_postsave.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_flow_postsave.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da07864ac83d980a4be1babc5378716a4a9915ddd3a02045a7390a569068f084
description: Admins can configure any type of flow to execute a business process after the changes that media planners and sales reps make to the configuration of an ad placement in a media plan are saved. If the requirement is to configure a flow that informs them about the next steps, admins can configure a screen flow or an autolaunched flow. If the business process has to run behind-the-scenes and doesn't require an immediate action from media planners or sales reps, configure a scheduled flow.
products:
  - Media
release: "264"
---
# Design of Flows Run After Saving Ad Placement Configuration in Media Plan

Admins can configure any type of flow to execute a business process after the changes that media planners and sales reps make to the configuration of an ad placement in a media plan are saved. If the requirement is to configure a flow that informs them about the next steps, admins can configure a screen flow or an autolaunched flow. If the business process has to run behind-the-scenes and doesn't require an immediate action from media planners or sales reps, configure a scheduled flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Considerations

Admins can only configure a flow to execute a business process that's related to changes saved in these tabs of the Line Item Configuration panel in media plans:

- Line Item
- Targeting
- Delivery
- Attribute
- Ad Spaces and Creatives
- Bundle Items

Admins can't execute a flow for changes saved on a custom tab that the admins have added to the Line Item Configuration panel.

## Flow Requirements

For a flow to execute in context of an ad placement and a Line Item Configuration panel tab, the admin must ensure that these resources are available in the flow:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14373e105">Resource Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14373e108">Resource Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14373e111">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Resource Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d14373e105 ">Variable</td>

            <td data-label="Resource Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d14373e108 ">
              <ul>
                <li>API Name: Id</li>

                <li>Data Type: Text</li>

                <li>Available for input: Selected</li>

              </ul>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d14373e111 ">The input variable stores the ID of the ad quote line for which the flow is
              executed.</td>

          </tr>
          <tr class="">
            <td data-label="Resource Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d14373e108 ">
              <ul>
                <li>API Name: TabKey</li>

                <li>Data Type: Text</li>

                <li>Available for input: Selected</li>

              </ul>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d14373e111 ">
              <p>The input variable stores the unique key of the Line Item Configuration panel
                tab for which the flow is executed.</p>
              <p>The possible values that passed onto the flow
                are</p>
              <ul>
                <li>lineitemdetails</li>

                <li>creatives</li>

                <li>attributes</li>

                <li>bundles</li>

                <li>delivery</li>

              </ul>
              <p style="margin-bottom:0;">These values uniquely identify the tab for changes were saved. Depending on
                how the admin wants to design their flows, the admin can use the value in the flow
                to identify for the next possible elements to execute in the flow.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Resource Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d14373e108 ">
              <ul>
                <li>API Name: SaveSuccess</li>

                <li>Data Type: Boolean</li>

                <li>Available for output: Selected</li>

              </ul>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d14373e111 ">This output variable indicates to the underlying logic of a media plan about
              whether the saved changes met the business requirements.</td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example The admin can configure a flow to check the media planners or sales reps changes were related to an ad placement of the type Video. If yes, the flow can indicate to the media planner or the sales reps about the person in the digital assets team who currently has available bandwidth to work with them on the sketches or the storyboard for the proposed video to show the advertiser or agency the media plan is for.

## Ad Availability View Configuration Record

To execute a flow when the changes made to a tab on the Line Item Configuration panel for an ad placement, admins must add this Ad Availability View Configuration record with these required values:

- Configuration Key: side-panel-post-save-flow
- Configuration Value: The API name of the flow to execute
- Is Active: Selected

To learn about how to create an Ad Availability View Configuration record, see [Configure a Pricing Model of Your Choice (Example)](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_pricing_model.htm&language=en_US).