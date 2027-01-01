---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 350feea4d90bc2ea283203cbede89f90dd8eeeb34f7829e5c2a191de630513be
title: Override an Edit Block LWC (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_override_an_edit_block_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_override_an_edit_block_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2252e92af46cdb8f42509a7360434d06f7fde95726f1b56d9be6f3b68cdb0e5
description: For the managed package runtime, apply custom code to an Edit Block by extending and overriding the Edit Block's lightning web components. Edit Blocks contain up to three LWC override fields based on the Edit Block's Edit mode.
products:
  - Omnistudio
release: "264"
---
# Override an Edit Block LWC (Managed Package)

For the managed package runtime, apply custom code to an Edit Block by extending and overriding the Edit Block's lightning web components. Edit Blocks contain up to three LWC override fields based on the Edit Block's Edit mode.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46160e48">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46160e54">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46160e60">
            <p style="margin-bottom:0;">Compatible Edit Modes</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46160e66">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e48 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">LWC Component Override</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e54 ">
            <p style="margin-bottom:0;">Customize the Edit Block component by extending the Edit Block
              component.</p>
          </td>

          <td data-label="Compatible Edit Modes" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e60 ">
            <p style="margin-bottom:0;">All</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e66 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e48 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Edit Block Label LWC Component Override</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e54 ">
            <p style="margin-bottom:0;">Customize the Edit Block's label by overriding the label component.</p>
          </td>

          <td data-label="Compatible Edit Modes" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e60 ">
            <p style="margin-bottom:0;">Cards, Long Cards</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e66 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e48 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Edit Block New LWC Component Override</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e54 ">
            <p style="margin-bottom:0;">Customize the Edit Block Card users click to create new entries by
              overriding the New LWC component.</p>
          </td>

          <td data-label="Compatible Edit Modes" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e60 ">
            <p style="margin-bottom:0;">Cards</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d46160e66 ">

          </td>

        </tr>
      </tbody>
    </table>

- **[Extend the Edit Block LWC (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_the_edit_block_lwc.htm&release=264.0.0&type=5)**  
    For the managed package runtime, customize an LWC Omniscript’s Edit Block by extending the Edit Block LWC.
- **[Extend the Edit Block Label LWC (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_the_edit_block_label_lwc.htm&release=264.0.0&type=5)**  
    For the managed package runtime, customize an LWC Edit Block's Label for the Cards and Long Cards edit modes by extending the Edit Block Label LWC. Exclusive to Cards and Long Cards edit mode, the Edit Block Label LWC overrides the original labels, including global actions.
- **[Extend the Edit Block New LWC (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_the_edit_block_new_lwc.htm&release=264.0.0&type=5)**  
    For the managed package runtime, customize an LWC Edit Block's new entry card by extending the Edit Block New LWC. Exclusive to the Card edit mode, the Edit Block New LWC overrides the new entry card.