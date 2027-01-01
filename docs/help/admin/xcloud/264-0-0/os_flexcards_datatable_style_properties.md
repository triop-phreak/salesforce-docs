---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3afbf6b1a3d66c7809f0203fb0743130276cfc8741018605e4b38c7e117be03
title: Flexcards Datatable Style Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_datatable_style_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_datatable_style_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c67e740ea1a954eaa7b5605e3a8cecd7d59986ab40fb817d8130ac1803a4c2fe
description: For the managed package runtime, configure style properties specific to the Datatable element from the Style panel of the Flexcard Designer.
products:
  - Omnistudio
release: "264"
---
# Flexcards Datatable Style Properties (Managed Package)

For the managed package runtime, configure style properties specific to the Datatable element from the Style panel of the Flexcard Designer.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To configure additional style properties common to all elements, see [Style Flexcard Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_style_flexcard_elements.htm&release=264.0.0&type=5 "For the managed package runtime, configure the look and feel of a Flexcard by styling individual elements, fields inside elements, and entire states. From the Style panel in the Flexcard Designer, design backgrounds, text, and borders; adjust heights, widths, and spacing inside and between elements; apply classes and inline styles; make your element responsive; and more.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d216812e59">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d216812e65">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d216812e71">
            <p style="margin-bottom:0;">Applies To</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Border Width</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Enter a number for the thickness of the border in pixels.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Table, Cells</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Border Type</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Select one or more border locations such as <kbd>top</kbd>, <kbd>bottom</kbd>, <kbd>right</kbd>, and <kbd>left</kbd>. To remove a border location, select it again from the dropdown.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Table, Cells</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Border Color</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Select a border color. Enter a Hex color code, such as #ff0000. Or click the colored box to select from a color picker.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Table, Cells</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Background Color</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Select a background color. Enter a Hex color code, such as #ff0000. Or click the colored box to select from a color picker.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Table, Cells, Table Head, Rows</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Font Weight</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Enter a value allowed by the <code>font-weight</code> CSS property, such as <kbd>bold</kbd>, <kbd>lighter</kbd>, <kbd>600</kbd>, and so on.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Table Head</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Font Family</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Enter one or more web-safe, SLDS, or Newport Design System fonts. Supports the font-family CSS property options. For example, enter a specific font, such as <kbd>Courier New</kbd>; a general font, such as <kbd>serif</kbd>; or a fallback list, such <kbd>Times New Roman, Courier New, serif</kbd>.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Table Head</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Text Decoration</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Set the appearance of decorative lines on the text. Enter a value allowed by the <code>text-decoration</code> CSS property, such as <kbd>underline</kbd> and <kbd>overline</kbd>.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Table Head</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Box Shadow</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Add a box shadow to cells. Enter a value allowed by the <code>box-shadow</code> CSS property, such as <kbd>2px 4px 3px #888888</kbd>.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Cells</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Padding Type</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Select where to add padding to your cells, such as bottom, both vertical spaces, both horizontal positions, or around the entire cell, and so on.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Cells</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Padding Size</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Select the size of the padding for all cells.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Cells</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Margin Type</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Select where to add margins to your cells, such as the bottom, both vertical spaces, both horizontal positions, around the entire cell, and so on.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Cells</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e59 ">
            <p style="margin-bottom:0;">Margin Size</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e65 ">
            <p style="margin-bottom:0;">Select the size of the margins for all cells.</p>
          </td>

          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d216812e71 ">
            <p style="margin-bottom:0;">Cells</p>
          </td>

        </tr>
      </tbody>
    </table>