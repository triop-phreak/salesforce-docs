---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 306126b41efa5f6095652fae4564831bbf1cf19b875f9cbc96feda001056f8c3
title: "Flow Screen Component: Payments Page"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_payments_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_payments_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0a3d66c3dd53b24041f36af6152d04cbc35c9d1f732fc3d45b0d16acc46be27
description: Users can enter their payment details to pay for service appointments by using the Payments Page component.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Payments Page

Users can enter their payment details to pay for service appointments by using the Payments Page component.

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
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Grand Amount</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The total charge for the service appointment. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: Integer </p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Merchant Account Payment Method Set</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The ID of the payment method set key of the merchant account. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Service Appointment</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The ID of the Service Appointment record as a string to retrieve payment
              details.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Validations</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;" dir="ltr">The error messages in the component.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: No</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Pay for Service Appointments</p>
            </td>

          </tr>
        </tbody>
      </table>