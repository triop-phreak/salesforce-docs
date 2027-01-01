---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbeb929f4ac0e7acc4e696b05032bfc99a6a1bd4b64b68a91fac3f28af464905
title: Text Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_text_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_text_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3205970a5c036d5890bf12e03476b3e6132cfb3d60328b2bb90b7e31e18fa906
description: For the managed package runtime, Text properties are configurable from the Properties panel when you select a Text element. With the Text element, enable users to enter a line of text in your Omniscript.
products:
  - Omnistudio
release: "264"
---
# Text Properties (Managed Package)

For the managed package runtime, Text properties are configurable from the Properties panel when you select a Text element. With the Text element, enable users to enter a line of text in your Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181268e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181268e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Mask</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e52 ">
            <p>Specifies the allowable input and sets the input's format. Use <strong class="uicontrol">A</strong>
              for any letter, <strong class="uicontrol">9</strong> for any number, <strong class="uicontrol">*</strong> for
              any character, and <strong class="uicontrol">[ ]</strong> to enclose optional characters. For
              more information about patterns, see <strong class="uicontrol">Pattern Mask</strong> at
              <a href="https://imask.js.org/guide.html#masked-pattern" target="_blank">https://imask.js.org/guide.html#masked-pattern</a>.
            </p>
            <p style="margin-bottom:0;">When you set the Mask property on text fields, Salesforce shows the
              default error message instead of custom error messages for those fields.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Minimum Length</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e52 ">
            <p style="margin-bottom:0;">The minimum number of characters the user must enter.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Maximum Length</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e52 ">
            <p style="margin-bottom:0;">The maximum number of characters the user can enter.</p>
          </td>

        </tr>
      </tbody>
    </table>