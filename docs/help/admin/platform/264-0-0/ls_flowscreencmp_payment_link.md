---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50a93ff75c189f9cf5c7e40eb20af5f16fd2fabff602cda1a0e87914fa2d5386
title: "Flow Screen Component: Payment Link"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_payment_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_payment_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3875d7ed3678c90bcae58426991a2e1b4ac2f6643d14573d52551bdba26cd65f
description: Users can generate a payment link to email or share using other communication channels by using the Payment Link component.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Payment Link

Users can generate a payment link to email or share using other communication channels by using the Payment Link component.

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
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Base Price</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The base cost of the service appointment. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Currency</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The currency of the base price.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
        </tbody>
      </table>