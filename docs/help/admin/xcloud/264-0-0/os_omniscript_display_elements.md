---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47f9361f53accc65bdb04473287e780f44da4f4b62f07bb16ac03bcd96e9b642
title: Omniscript Display Elements (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscript_display_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_display_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f6c94118b597eafa8e2619d862f513fc4b2231191044fb3b058cffd6f035641
description: For the managed package runtime, understand the Omniscript elements in the Display section.
products:
  - Omnistudio
release: "264"
---
# Omniscript Display Elements (Managed Package)

For the managed package runtime, understand the Omniscript elements in the Display section.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159596e48">
            <p style="margin-bottom:0;">Element Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159596e54">
            <p style="margin-bottom:0;">Element Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159596e60">
            <p style="margin-bottom:0;">Template</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159596e66">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e48 ">
            <p style="margin-bottom:0;">Headline</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e54 ">
            <p style="margin-bottom:0;">The Headline element is used to create a heading with the Rich Text
              editor.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e60 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcHeadline.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">vlcHeadline.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e66 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_using_the_rich_text_editor_in_the_vlocity_omniscript_designer.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, the Text Block and horizontal mode Instructions use a Rich Text Editor to display HTML in an Omniscript.">Use the Rich Text Editor in the Vlocity Omniscript
                Designer</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e48 ">
            <p style="margin-bottom:0;">Line Break</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e54 ">
            <p style="margin-bottom:0;">The Line Break element displays a line break.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e60 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcLineBreak.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcLineBreak.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e66 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_line_break.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, the Line Break element creates a line break in the Omniscript wherever it exists. Elements placed after a line break start on the next line regardless of another element's width. Place the Line break element directly above the element that should begin on a new line.">Use the Line Break
                Element to Add Line Breaks in an Omniscript</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e48 ">
            <p style="margin-bottom:0;">Text Block</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e54 ">
            <p>The Text Block element displays a block of text to the user.</p>
            <p style="margin-bottom:0;">The Write HTML of Text Block to Data JSON checkbox is deprecated. This
              feature only applies to Angular Omniscripts.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e60 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcTextblock.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcTextblock.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d159596e66 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_using_the_rich_text_editor_in_the_vlocity_omniscript_designer.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, the Text Block and horizontal mode Instructions use a Rich Text Editor to display HTML in an Omniscript.">Use the Rich Text Editor in the Vlocity Omniscript
                Designer</a>
            </p>
            <p style="margin-bottom:0;">Use the Text Block element in LWC Omniscripts, which don’t support the
              Headline element.</p>
          </td>

        </tr>
      </tbody>
    </table>