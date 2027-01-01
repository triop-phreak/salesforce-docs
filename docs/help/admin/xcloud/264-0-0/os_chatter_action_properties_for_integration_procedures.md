---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 920a67fe20c88ceaa1db728c75bbed05512a14436c623108c3e9b832bcbe40ad
title: Chatter Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_chatter_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_chatter_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4672304a9f00a2d0d81d3a390a9356717372fed51c90b613dba6390050f82967
description: For the managed package runtime, these properties are unique to or function in a unique manner in Chatter Actions. All properties except Markup Type support merge fields. The Chatter Action creates a Chatter post and sends it to a Chatter feed.
products:
  - Omnistudio
release: "264"
---
# Chatter Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Chatter Actions. All properties except **Markup Type** support merge fields. The Chatter Action creates a Chatter post and sends it to a Chatter feed.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To obtain the Id for the **Mentioned User Id**, **Subject Id**, **Image Id**, or **File Id** property, go to the object's record page and select the Id from the URL.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150391e65">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150391e71">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e65 ">
              <p style="margin-bottom:0;">Community Id</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e71 ">
              <p style="margin-bottom:0;">Id of the Community to which to post.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e65 ">
              <p style="margin-bottom:0;">Mentioned User Id</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e71 ">
              <p style="margin-bottom:0;">User Id to mention in the post. Can be a single value or a JSON list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e65 ">
              <p style="margin-bottom:0;">Markup Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e71 ">
              <p style="margin-bottom:0;">Leave blank or select <strong class="uicontrol">Bold</strong>, <strong class="uicontrol">Italic</strong>, or <strong class="uicontrol">Underline</strong> to determine the style of the <strong class="uicontrol">Text</strong> property.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e65 ">
              <p style="margin-bottom:0;">Subject Id</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e71 ">
              <p style="margin-bottom:0;">(Required) Id of the object that has the Chatter feed. Can be any object that supports Chatter feeds, such as Account, Contact, User, or Group.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e65 ">
              <p style="margin-bottom:0;">Image Id</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e71 ">
              <p style="margin-bottom:0;">Id of a File object to be used as an image for the post. Can be a single value or a JSON list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e65 ">
              <p style="margin-bottom:0;">File Id</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e71 ">
              <p style="margin-bottom:0;">Id of a File object to be included as an attachment to the post. Can be a single value or a JSON list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e65 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150391e71 ">
              <p style="margin-bottom:0;">Text of the post. Can include merge fields and HTML markup.</p>
            </td>

          </tr>
        </tbody>
      </table>