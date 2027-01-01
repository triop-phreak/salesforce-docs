---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2aab7ecb63986054d27a0998cdc230935fa60f20d6768f5676571fae5c233fd
title: Radio Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_radio_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_radio_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75f810b15c02345f7a2c1d25cb4de7f5d8b82e1aa1858508c98f6eab04bd7922
description: For the managed package runtime, Radio properties are configurable from the Properties panel when you select a Radio element. With the Radio element, enable users to make a selection from one or more options in your Omniscript.
products:
  - Omnistudio
release: "264"
---
# Radio Properties (Managed Package)

For the managed package runtime, Radio properties are configurable from the Properties panel when you select a Radio element. With the Radio element, enable users to make a selection from one or more options in your Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319180e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319180e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Auto Advance</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Advances the user to the next step when they click this option.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Choose existing image</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Choose from a list of images available in your org.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Controlling Field Element</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">The Omniscript element name on which to base the options displayed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Controlling Field Source</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">The Apex Class on which to base the options displayed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Controlling Field Type</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Displays options based on the selection of another value. Select Custom to retrieve picklist options from an Apex class. Select SObject to retrieve dependent picklist values from a Salesforce object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Display Mode</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Specifies how to display the options.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Enable Caption</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Displays a caption below the image.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Height</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Sets the image height.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Image Count In Row</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Sets how many images per row to display.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Label</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">The option's visible label.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Option Source</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Specifies where the list of options come from. If Manual, enter value/label pairs. If Custom, enter the Apex class and method in the format <code>ClassName.method</code>. If SObject, retrieves the picklist values from the Salesforce object and field, in the format <code>ObjectAPIName.FieldAPIName</code>. If Image, when <strong class="uicontrol">Display Mode</strong> is Image, manually enter value/label pairs and upload images to display.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Options</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Specifies the options the user can choose from.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Source</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Enter the source depending on the <strong class="uicontrol">Option Source</strong> selected. If Custom, enter the name of a method to call on a class in the format <code>class.method</code>. If SObject, enter the name of a field on an object in the format <code>SObject.field</code>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Use as Default</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Selects the option by default.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Value</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">The value of the option.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Width</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319180e52 ">
            <p style="margin-bottom:0;">Sets the image height.</p>
          </td>

        </tr>
      </tbody>
    </table>