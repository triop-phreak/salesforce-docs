---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 017053576fc6d97f32e3ba050cf837cebde3d588c0313aea35fcd2bb7c193faf
title: Loop Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_loop_block_properties_49255.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_loop_block_properties_49255.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37408a74591923b3564d71615a8e78aed6b58d575bcf2b2a8b252ca8bb7eba69
description: A Loop Block iterates over the items in a data array, enabling the Actions within it to repeat for each item. The array input to the Loop Block is processed so that each iteration receives only one item in the array.
products:
  - Omnistudio
release: "264"
---
# Loop Block

A Loop Block iterates over the items in a data array, enabling the Actions within it to repeat for each item. The array input to the Loop Block is processed so that each iteration receives only one item in the array.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71821e34">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71821e40">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71821e34 ">
            <p style="margin-bottom:0;">Loop List</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71821e40 ">
            <p style="margin-bottom:0;">Accepts a JSON node containing an array.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71821e34 ">
            <p style="margin-bottom:0;">Loop Output</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71821e40 ">
            <p>Configurable Key/Value pairs to be available to subsequent Integration
              Procedure steps. Enter a Key and set the Value to the response of an Action
              within the Loop Block. The value can use merge field syntax, percentage
              signs on either side of the node name, to access that response. By default,
              if no Key/Value pairs are specified, a response of <code>{ "success": "OK" }</code> is returned for each
              item processed in the array.</p>
            <p style="margin-bottom:0;">Use this property with care. It returns the data you request for every
              iteration. If the Loop Block iterates 1000 times, it returns 1000 responses.
              This property is most useful for debugging or returning a limited
              dataset.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71821e34 ">
            <p style="margin-bottom:0;">Execution Conditional Formula</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71821e40 ">
            <p style="margin-bottom:0;">Controls whether the Loop Block executes based on an expression that
              evaluates to true or false.</p>
          </td>

        </tr>
      </tbody>
    </table>