---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51f5631881207775fef18c48c7421a112f38620dfd3f4156afdaa245529ec827
title: "Data Capture Flow Screen Component: Picklist"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a4b9280f4caf075a06d9344f86bcce432d445fa2a70e68081fc26df8fc49ead
description: Let users select values from lists you define.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Component: Picklist

Let users select values from lists you define.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: &nbsp;Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

**Picklist**

![Data Capture Picklist Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_dc_component_picklist.png)

**Compact Picklist**

![Data Capture Picklist Component Compact Version](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_dc_component_picklist_compact.png)

## Configure the Picklist Component

You can select resources from the flow, such as variables or global constants, or you can manually enter a value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.247956403269757%">
          <col style="width:72.75204359673025%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156143e99">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156143e102">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e99 ">
              <strong class="uicontrol">Label</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e102 ">The label that the user sees.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e99 ">
              <strong class="uicontrol">Compact</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e102 ">Determines whether to show the picklist in compact mode. When the value is
              false, the picklist doesn't show in compact mode. Compact mode is best for a short
              list of options.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e99 ">
              <strong class="uicontrol">Disabled</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e102 ">Determines if the user can change the selected options.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e99 ">
              <strong class="uicontrol">Read-Only</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e102 ">Determines if the user sees the picklist as read-only.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e99 ">
              <strong class="uicontrol">Required</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e102 ">Determines if the user must select an option. </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e99 ">
              <strong class="uicontrol">Selected Picklist Labels</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e102 ">
              <p style="margin-bottom:0;">A semi-colon separated list of the labels with the options the user selected.
                Output only.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e99 ">
              <strong class="uicontrol">Selected Picklist Values</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d156143e102 ">A semi-colon separated list of the picklist values selected by the user. Output
              only.</td>

          </tr>
        </tbody>
      </table>