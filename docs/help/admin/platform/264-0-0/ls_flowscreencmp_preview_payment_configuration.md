---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ab6c9d16457bba4c0d0488327af3f20f6e79d5ab769d78c4dbcf98ab33f4c41
title: "Flow Screen Component: Preview Payment Configuration"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_preview_payment_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_preview_payment_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 142b53793a121828326ae333863ce830c65d63f4f5b2b00787028f087cd01be3
description: Users can preview the selected work types and service territories and their configured rates using the Preview Payment Configuration component.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Preview Payment Configuration

Users can preview the selected work types and service territories and their configured rates using the Preview Payment Configuration component.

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
              <p style="margin-bottom:0;" dir="ltr">Used in: ​​Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Base Price</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The base cost of the service appointment. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Currency ISO Code</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The currency of the base price.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Select All Service Territories </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Specifies whether to select all of the service territory records.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: Boolean</p>
              <p dir="ltr">Required: No</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Select All Work Types</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Specifies whether to select all of the work type records.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: Boolean</p>
              <p dir="ltr">Required: No</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Service Territories</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The list of selected service territories.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: Records</p>
              <p dir="ltr">Required: No</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Work Types</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The list of selected work type records.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: Records</p>
              <p dir="ltr">Required: No</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
        </tbody>
      </table>