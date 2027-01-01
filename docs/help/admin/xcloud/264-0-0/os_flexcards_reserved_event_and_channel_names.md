---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e7cc8443ed534c89eca4bf363347e93cf66f30c854abeb31add77e4daea5a22
title: Flexcards Reserved Event and Channel Names (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_reserved_event_and_channel_names.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_reserved_event_and_channel_names.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d73dc2339fb8446e3c0dd1aa0765ea3ea9daad2b088462a142c69607cff3430
description: For the managed package runtime, when configuring pubsub and custom events, there are some event names and channel names that are reserved for specific purposes. These reserved names are listed here.
products:
  - Omnistudio
release: "264"
---
# Flexcards Reserved Event and Channel Names (Managed Package)

For the managed package runtime, when configuring pubsub and custom events, there are some event names and channel names that are reserved for specific purposes. These reserved names are listed here.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The reserved names in the following table should only be used as the Channel Name or Event Name for the purposes described.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104583e51">
            <p style="margin-bottom:0;">Reserved Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104583e57">
            <p style="margin-bottom:0;">Event Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104583e63">
            <p style="margin-bottom:0;">Property Name Used In</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104583e69">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104583e75">
            <p style="margin-bottom:0;">Reference</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Reserved Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e51 ">
            <p style="margin-bottom:0;">close_modal</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e57 ">
            <p style="margin-bottom:0;">Pubsub Event</p>
          </td>

          <td data-label="Property Name Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e63 ">
            <p style="margin-bottom:0;">Channel Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e69 ">
            <p style="margin-bottom:0;">Used to automatically close a Flyout modal when its channel name is
              registered as <code>close_modal</code>.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e75 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Reserved Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e51 ">
            <p style="margin-bottom:0;">closemodal</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e57 ">
            <p style="margin-bottom:0;">Custom Event</p>
          </td>

          <td data-label="Property Name Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e63 ">
            <p style="margin-bottom:0;">Event Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e69 ">
            <p style="margin-bottom:0;">Used to close a Flyout modal from an action.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e75 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Reserved Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e51 ">
            <p style="margin-bottom:0;">close</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e57 ">
            <p style="margin-bottom:0;">Pubsub Event</p>
          </td>

          <td data-label="Property Name Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e63 ">
            <p style="margin-bottom:0;">Event Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e69 ">
            <p style="margin-bottom:0;">Used to automatically close a Flyout modal in combination with the <code>close_modal</code> channel name.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e75 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Reserved Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e51 ">
            <p style="margin-bottom:0;">resetselectedcards</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e57 ">
            <p style="margin-bottom:0;">Custom Event</p>
          </td>

          <td data-label="Property Name Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e63 ">
            <p style="margin-bottom:0;">Event Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e69 ">
            <p style="margin-bottom:0;">Used to reset all selected child cards across multiple parent cards.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e75 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Reserved Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e51 ">
            <p style="margin-bottom:0;">selectcards_</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e57 ">
            <p style="margin-bottom:0;">Custom Event</p>
          </td>

          <td data-label="Property Name Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e63 ">
            <p style="margin-bottom:0;">Event Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e69 ">
            <p style="margin-bottom:0;">Used in a custom event listener to update an Omniscript with data from user
              selected cards.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d104583e75 ">

          </td>

        </tr>
      </tbody>
    </table>

The reserved names in the following list are used to execute specific events and should not be used as an Event Name when configuring a custom or pubsub event.

- updateparent
- executeaction
- updateos
- setvalue
- fireactionevent
- reload
- updatedatasource
- remove
- showtoast
- updatestyle
- updatefieldbinding