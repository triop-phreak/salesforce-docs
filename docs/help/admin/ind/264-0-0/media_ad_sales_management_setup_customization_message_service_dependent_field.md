---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 852d30d68d30793fc1eea355008371ef95e75c6ac02a93d7ffc8ef123e3475a5
title: Dependent Field Configuration with Messaging Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_message_service_dependent_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_message_service_dependent_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c284bc738e054608cb0d201ae4c174d793606d9b9aee46d359a77c2c827a27f3
description: The lightning__MediaASM_ConfigurationDependentFieldResponseNotification message channel along with an Ad Availability View Configuration record enables you to implement a process to decide value of dependent fields on the Line Item tab of the Line Item Configuration panel of media plans based on the value of the fields that the dependent field is relies on.
products:
  - Media
release: "264"
---
# Dependent Field Configuration with Messaging Channel

The lightning\_\_MediaASM\_ConfigurationDependentFieldResponseNotification message channel along with an Ad Availability View Configuration record enables you to implement a process to decide value of dependent fields on the Line Item tab of the Line Item Configuration panel of media plans based on the value of the fields that the dependent field is relies on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Ad Availability View Configuration Record for Dependent Fields

The admin must create an Ad Availability View Configuration record to decide the list of dependent fields and the fields that they depend on. Here's how the field must be record must be configured:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106796e66">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106796e69">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d106796e66 ">Configuration Key</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106796e69 ">dependent-fields</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d106796e66 ">Configuration Value</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106796e69 ">
              <p>A JSON that lists the developer name of the dependent field and the object that
                the field is a part of and the developer name of the field that the dependent field
                relies on and the object that the field is a part
                of.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "dependentFields": [
    {
      "entityApiName": "Developer Name of Object with Dependent Field",
      "fieldApiName": "Developer Name of Dependent Field",
      "dependsOn": [
        {
          "entityApiName": "Developer Name of Object with Field that Dependent Field Relies On",
          "fieldApiName": "Developer Name of Field that Dependent Field Relies On"
        }
      ]
    }
  ]
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d106796e66 ">Is Active</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106796e69 ">Selected</td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example Gotham Media wants to ensure that media planners and sales reps are able sweeten media plans during negotiations by offering a few add-on ad placements for free. To implement this, the admin has created a custom Boolean type field on the Ad Quote Line object named Free Add On. When a media planner or sales rep adds this selects this field, the revised price is ad placement is automatically changed to zero. Here's how the Ad Availability View Configuration record is configured in this scenario:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106796e123">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106796e126">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d106796e123 ">Configuration Key</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106796e126 ">dependent-fields</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d106796e123 ">Configuration Value</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d106796e126 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "dependentFields": [
    {
      "entityApiName": "AdQuoteLine",
      "fieldApiName": "RevisedPrice",
      "dependsOn": [
        {
          "entityApiName": "AdQuoteLine",
          "fieldApiName": "isFreeAddOn__c"
        }
      ]
    }
  ]
}</code></pre>
                </td>

              </tr>
            </tbody>
          </table>

## Ad Availability View Configuration Record for Line Item Tab of Line Item Configuration Panel

An Ad Availability View Configuration record that decides which sections and fields are displayed on the Line Item tab of the Line Item Configuration panel is already added to the org by the Media Plan and Proposal Configuration setting. The admin must update the record to ensure that both the list of dependent fields and the fields that they rely on are available for media planners and sales reps to view and edit.

To understand how you can turn on the Media Plan and Proposal Configuration setting and edit the Ad Availability View Configuration record for the Line Item tab, see:

- [Enable Features for Advertising Sales Management](https://help.salesforce.com/s/articleView?language=en_US&id=ind.media_ad_sales_management_setup_enable.htm)
- [Default Ad Availability View Configuration Records](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_records.htm&language=en_US)

## Message Channel for Dependent Fields in the Line Item Tab of Line Item Configuration Panel

Lightning Message Channel has two key methods: publish and subscribe. The publish method is used to send data to the message channel and the subscribe method is used to get data from the message channel.

The lightning\_\_MediaASM\_ConfigurationDependentFieldResponseNotification message channel provided with Advertising Sales Management enables admins to set up a custom implementation to get information about fields that dependent fields rely on and then send information back to the media plan about the values to update on the dependent fields.

Whenever a value for a field that a dependent field relies on is updated, the publish method for the message channel is invoked and the publish method sends this information to the message channel:

- The developer name and value of all the fields that are available on the Line Item tab and the developer name of the objects that the fields are a part of.
- The developer name of the field whose value change executed the publish method and the developer name of the object that the field is a part of.

The admin can configure a custom process to filter the value of the field that the dependent field relies on and to decide the updated value of the dependent field. After the dependent field value is decides the custom process can invoke the subscribe method to send the value of the dependent field back to the Line Item tab. The subscribe method sends this information back:

- The developer name of the dependent field whose value must be updated and the developer name of the object that the dependent field is part of.
- The value that must be set of the dependent field and the value that must be displayed on the Line Item tab for the dependent field.
- The details of the list of values that are available for the dependent field in case if the dependent field's type is Picklist.
- Boolean values to indicate whether the dependent field can be edited or can be seen on the Line Item tab.
- A boolean value to indicate whether the dependent field value must be changed.

The Line Item tab automatically receives the information from the subscribe method. After the information is received, the value of the dependent field is changes based on the information is received.

The Line Item tab doesn't automatically display the updated value of the dependent field, media planners and sales reps must refresh the Ad Placement table in the media plan to see the updated value.