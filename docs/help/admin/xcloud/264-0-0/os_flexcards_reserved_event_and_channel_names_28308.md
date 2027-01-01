---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a8ad2c291676f40535eda5c814c0e8253db4d6ab70ea31f308267324968ff9c
title: Flexcards Reserved Event and Channel Names
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_reserved_event_and_channel_names_28308.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_reserved_event_and_channel_names_28308.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ea350bcc33ba4738ddfbcdd31c2aea2e52d1ff3484fb8322051168da049285e
description: Review the event names and channel names that are reserved for specific purposes and use cases.
products:
  - Omnistudio
release: "264"
---
# Flexcards Reserved Event and Channel Names

Review the event names and channel names that are reserved for specific purposes and use cases.

Only use the reserved names in this table for their intended purpose.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43028e39">
            <p style="margin-bottom:0;">Reserved Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43028e45">
            <p style="margin-bottom:0;">Event Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43028e51">
            <p style="margin-bottom:0;">Property Name Used In</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43028e57">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Reserved Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e39 ">
            <p style="margin-bottom:0;">close_modal</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e45 ">
            <p style="margin-bottom:0;">Pubsub Event</p>
          </td>

          <td data-label="Property Name Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e51 ">
            <p style="margin-bottom:0;">Channel Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e57 ">
            <p style="margin-bottom:0;">Close a flyout window automatically when its channel name is <code>close_modal</code>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Reserved Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e39 ">
            <p style="margin-bottom:0;">closemodal</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e45 ">
            <p style="margin-bottom:0;">Custom Event</p>
          </td>

          <td data-label="Property Name Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e51 ">
            <p style="margin-bottom:0;">Event Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e57 ">
            <p style="margin-bottom:0;">Close a flyout window from an action.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Reserved Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e39 ">
            <p style="margin-bottom:0;">close</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e45 ">
            <p style="margin-bottom:0;">Pubsub Event</p>
          </td>

          <td data-label="Property Name Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e51 ">
            <p style="margin-bottom:0;">Event Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e57 ">
            <p style="margin-bottom:0;">Close a flyout window automatically in combination when its channel name is
              <code>close_modal</code>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Reserved Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e39 ">
            <p style="margin-bottom:0;">resetselectedcards</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e45 ">
            <p style="margin-bottom:0;">Custom Event</p>
          </td>

          <td data-label="Property Name Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e51 ">
            <p style="margin-bottom:0;">Event Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e57 ">
            <p style="margin-bottom:0;">Reset all selected child cards across multiple parent cards.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Reserved Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e39 ">
            <p style="margin-bottom:0;">selectcards_</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e45 ">
            <p style="margin-bottom:0;">Custom Event</p>
          </td>

          <td data-label="Property Name Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e51 ">
            <p style="margin-bottom:0;">Event Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43028e57 ">
            <p style="margin-bottom:0;">In a custom event listener, update an Omniscript with data from cards that
              the user selects.</p>
          </td>

        </tr>
      </tbody>
    </table>

Because Omnistudio uses these reserved names for specific events, don’t use them when setting up events:

- executeaction
- fireactionevent
- reload
- remove
- setvalue
- showtoast
- updatedatasource
- updatefieldbinding
- updateos
- updateparent
- updatestyle