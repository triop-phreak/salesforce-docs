---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a93af65fe82b6c39ca06fa35bd00cd3b39d148267ae21e4802e0b2d56e9dc7f7
title: Conditional Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_conditional_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_conditional_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28d7bdbd9a5e58fede90a27f4bf42c8d636531da2a7332487c28bdc06d964548
description: Use a Conditional Block to group actions and blocks behind a formula without performing a loop or merging a list. The Conditional Block’s only job is to control the Integration Procedure flow. A Conditional Block executes in its entirety if an expression is true, executes one of a set of mutually exclusive conditions defined in the steps it contains, or both.
products:
  - Omnistudio
release: "264"
---
# Conditional Block

Use a Conditional Block to group actions and blocks behind a formula without performing a loop or merging a list. The Conditional Block’s only job is to control the Integration Procedure flow. A Conditional Block executes in its entirety if an expression is true, executes one of a set of mutually exclusive conditions defined in the steps it contains, or both.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64433e34">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64433e40">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64433e34 ">
            <p style="margin-bottom:0;">Execution Conditional Formula</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64433e40 ">
            <p style="margin-bottom:0;">Specifies that the entire Conditional Block runs only if this formula evaluates to true.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64433e34 ">
            <p style="margin-bottom:0;">Is If Else Block</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64433e40 ">
            <p style="margin-bottom:0;">Specifies that all actions within the block except optionally the last have mutually exclusive <strong class="uicontrol">Execution Conditional Formula</strong> values. If the last action has a blank <strong class="uicontrol">Execution Conditional Formula</strong>, it runs only if the <strong class="uicontrol">Execution Conditional Formula</strong> values of all the other actions evaluate to false.</p>
          </td>

        </tr>
      </tbody>
    </table>