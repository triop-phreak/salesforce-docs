---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0ff99ca7c0ba40541c7eb321fcc5abdd51ea18c6ace91a5c5a3ed29210cae82
title: "Flow Screen Component: Select Payment Parameters"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_select_payment_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_payment_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c48954e9075f205b8f5c1c5b5409d60a180f3549ad1d803b0da3fec20b16cd1
description: Users can select an object (such as service territories or work types) to define their payment configuration by using the Select Payment Parameters component.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Select Payment Parameters

Users can select an object (such as service territories or work types) to define their payment configuration by using the Select Payment Parameters component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Attribute</strong></td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Additional Information</strong></td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Use underscores and alphanumeric characters without spaces. Begin the name
              with a letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Search Record Type</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The record type to search for.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Record Type </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The record type to identify and retrieve the related data. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Record Type Label</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The label that appears above the record type fields.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: No</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Record Type Place Holder</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The placeholder text for the Search Record Type field.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: No</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Select All Label</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The label that appears on the Select All button.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Output</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: No</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Selected Records</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The collection of selected records</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Output</p>
              <p dir="ltr">Data type: Array</p>
              <p dir="ltr">Required: No</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Show Select All</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Specify whether to display the Select All checkbox.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Output</p>
              <p dir="ltr">Data type: Boolean</p>
              <p dir="ltr">Required: No</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
        </tbody>
      </table>