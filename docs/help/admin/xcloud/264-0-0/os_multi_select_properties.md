---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4291451afc65beb8b0916a3f1d4fee42de9558f23ef296869be4d03a60dbd143
title: Multi-Select Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_multi_select_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_multi_select_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa00b76257611eb7a09ce5f1b69127002edad057b4499cdfbccffed880690878
description: For the managed package runtime, Multi-Select properties are configurable from the Properties panel when you select a Multi-Select element. With the Multi-Select element, enable users to select one or more items from one or more options in your Omniscript.
products:
  - Omnistudio
release: "264"
---
# Multi-Select Properties (Managed Package)

For the managed package runtime, Multi-Select properties are configurable from the Properties panel when you select a Multi-Select element. With the Multi-Select element, enable users to select one or more items from one or more options in your Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d327640e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d327640e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Choose existing image</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Choose from a list of images available in your org.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Controlling Field Element</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">The Omniscript element name on which to base the options displayed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Controlling Field Source</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">The Apex Class on which to base the options displayed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Controlling Field Type</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Displays options based on the selection of another value. Select Custom to retrieve picklist options from an Apex class. Select SObject to retrieve dependent picklist values from a Salesforce object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Display Mode</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Specifies how to display the options.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Enable Caption</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Displays a caption below the image.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Height</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Sets the image height.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Image Count In Row</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Sets how many images per row to display.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Label</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">The option's visible label.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Option Source</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Specifies where the list of options come
              from. If Manual (available when Display Option isn't Image), enter
              value/label pairs.&nbsp; If Custom, enter the Apex class and method in the format
              <code>ClassName.method</code>. If SObject,
              retrieves the picklist values from the Salesforce object and field, in the
              format <code>ObjectAPIName.FieldAPIName</code>. If
              Image (available when Display Mode is Image), manually enter value/label
              pairs and upload images to display.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Options</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Specifies the options the user can choose from.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Source</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Enter the source depending on the <strong class="uicontrol">Option Source</strong> selected. If Custom, enter the name of a method to call on a class in the format <code>class.method</code>. If SObject, enter the name of a field on an object in the format <code>SObject.field</code>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Use as Default</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Selects the option by default.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Value</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">The value of the option.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Width</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327640e52 ">
            <p style="margin-bottom:0;">Sets the image height.</p>
          </td>

        </tr>
      </tbody>
    </table>