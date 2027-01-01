---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0ee00c9fba56570a85b454082dc5f52a961dff9d8a37e53431f1e4fb168c5f6
title: Design of Flows Run Before Saving Ad Placement Configuration in Media Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_flow_presave.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_flow_presave.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7747f82dd9a6ecc19cd01052cf25540ebf2ce4a5f68504f3bf99c5c0362f757a
description: Admins can configure any type of flow to execute a business process when media planners and sales reps make changes to the configuration of ad placements in media plans and try to save their changes. If the requirement is to run a process that's actionable on media planners or sales reps, admins can configure a screen flow or an autolaunched flow. If the business process has to run behind-the-scenes and doesn't require an immediate action from media planners or sales reps, configure a scheduled flow.
products:
  - Media
release: "264"
---
# Design of Flows Run Before Saving Ad Placement Configuration in Media Plan

Admins can configure any type of flow to execute a business process when media planners and sales reps make changes to the configuration of ad placements in media plans and try to save their changes. If the requirement is to run a process that's actionable on media planners or sales reps, admins can configure a screen flow or an autolaunched flow. If the business process has to run behind-the-scenes and doesn't require an immediate action from media planners or sales reps, configure a scheduled flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Considerations

Admins can only configure a flow to execute a business process that's related to changes in these tabs of the Line Item Configuration panel in media plans:

- Line Item
- Delivery
- Attribute
- Ad Spaces and Creatives
- Bundle Items

Admins can't execute a flow for changes made by media planners and sales reps on a custom tab that the admins have added to the Line Item Configuration panel.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34583e101">Resource Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34583e104">Resource Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34583e107">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Resource Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d34583e101 ">Variable</td>

            <td data-label="Resource Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e104 ">
              <ul>
                <li>API Name: Id</li>

                <li>Data Type: Text</li>

                <li>Available for input: Selected</li>

              </ul>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e107 ">The input variable stores the ID of the ad quote line for which the flow is
              executed.</td>

          </tr>
          <tr class="">
            <td data-label="Resource Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e104 ">
              <ul>
                <li>API Name: TabKey</li>

                <li>Data Type: Text</li>

                <li>Available for input: Selected</li>

              </ul>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e107 ">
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
              <p style="margin-bottom:0;">These values uniquely identify the tab for which the media planner or sales
                rep tried to make changes. Depending on how the admin wants to design their flows,
                the admin can use the value in the flow to identify for the next possible elements
                to execute in the flow.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Resource Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e104 ">
              <ul>
                <li>API Name: Data</li>

                <li>Data Type: Text</li>

                <li>Available for input: Selected</li>

              </ul>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e107 ">The input variable stores information about the changes that the media planner
              or sales rep has made on a tab before trying to save the changes.</td>

          </tr>
          <tr class="">
            <td data-label="Resource Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e104 ">
              <ul>
                <li>API Name: Response_IsSuccess</li>

                <li>Data Type: Boolean</li>

                <li>Available for output: Selected</li>

              </ul>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e107 ">
              <p>This output variable indicates to the underlying logic of a media plan about
                whether the ad placement changes must be saved or not.</p>
              <p style="margin-bottom:0;">If the flow passes on
                <var>true</var> as the value, then the changes are saved.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Apart from these required parameters, admins can also add two optional resources that can display warning or error toast messages on the media plan if there are any issues with the changes made to the ad placement:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34583e247">Resource Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34583e250">Resource Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34583e253">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Resource Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d34583e247 ">Variable</td>

            <td data-label="Resource Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e250 ">
              <ul>
                <li>API Name: Response_Errors</li>

                <li>Data Type: Text</li>

                <li>Allow multiple values (collection): Selected</li>

                <li>Available for output: Selected</li>

              </ul>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e253 ">The output variable stores the message that's displayed on an error toast on
              the media plan.</td>

          </tr>
          <tr class="">
            <td data-label="Resource Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e250 ">
              <ul>
                <li>API Name: Response_Warning</li>

                <li>Data Type: Text</li>

                <li>Allow multiple values (collection): Selected</li>

                <li>Available for output: Selected</li>

              </ul>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34583e253 ">The output variable stores the message that's displayed on a warning toast on
              the media plan.</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip Use these optional parameters for flows that are executed as soon as a media planner or a sales reps try to save their changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example The admin can configure a flow to check whether the media planner or sales rep has added a discount that's more than $20 or 30%. The flow use the TabKey variable to check whether the flow is executed for the Line Items tab and then use the Data variable in succeeding elements to find out whether the discount changes are beyond the set threshold. If the flow finds that the discount changes are within the threshold, then the flow can set the value of the Response\_IsSuccess variable to true. If the discount changes are beyond the threshold, then the flow can set the value of the Response\_IsSuccess variable to false and display a screen component on the media plan to inform the media planners or sales reps about the possible next steps.

## Ad Availability View Configuration Record

To execute a flow when media planners and sales reps try to save changes on a tab of the Line Item Configuration panel for an ad placement, admins must add this Ad Availability View Configuration record with these required values:

- Configuration Key: side-panel-pre-save-flow
- Configuration Value: The API name of the flow to execute
- Is Active: Selected

To learn about how to create an Ad Availability View Configuration record, see [Configure a Pricing Model of Your Choice (Example)](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_pricing_model.htm&language=en_US).