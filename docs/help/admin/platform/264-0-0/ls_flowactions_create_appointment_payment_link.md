---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbc98a4ba4080c921e7c5a93fa30886d94feb14e1fc00125203b00b36afca8e7
title: "Flow Action: Create Appointment Payment Link"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowactions_create_appointment_payment_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_create_appointment_payment_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be4ef80eae5994f558de7812230933e52056908639ea9b91b40667369e0addec
description: Use the Create Appointment Payment Link action to generate a link to pay for a service appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Action: Create Appointment Payment Link

Use the Create Appointment Payment Link action to generate a link to pay for a service appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30248e68">Input Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30248e71">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30248e74">Data Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d30248e68 ">Payment Method Set Key ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30248e71 ">
              <p>A payment method set is a group of payment methods that users can select from.
                The payment method set key ID is the ID of the payment method set to use to create the
                payment link. </p>
              <p style="margin-bottom:0;">If you don’t specify this parameter, this parameter is fetched from the
                Scheduler’s Settings page. </p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30248e74 ">Payment Method Set Key</td>

          </tr>
          <tr class="">
            <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d30248e68 ">
              <p style="margin-bottom:0;">Service Appointment ID</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30248e71 ">The ID of the service appointment to pay for. </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30248e74 ">String</td>

          </tr>
          <tr class="">
            <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d30248e68 ">Payment Reminder Email Template</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30248e71 ">The developer name of the email template used to send the payment link to
              users. If you don’t specify a template name, no email is sent when an appointment is
              modified.</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30248e74 ">String</td>

          </tr>
        </tbody>
      </table>