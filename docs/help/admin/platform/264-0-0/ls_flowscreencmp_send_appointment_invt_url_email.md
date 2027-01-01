---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 048c9adc5a4f8ecbf6cadb68212c698ee16f219996a29734be0b4a33e7139110
title: "Flow Screen Component: Send Appointment Invitation URL Email"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_send_appointment_invt_url_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_send_appointment_invt_url_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c82c669dd0f52e9ba7fd0bff8ff18e35f4e782450ff8c7c6f58fb2eade3a84d
description: With this component, users can compose an email with the generated appointment invitation URL and send the email to the selected actionable list members.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Send Appointment Invitation URL Email

With this component, users can compose an email with the generated appointment invitation URL and send the email to the selected actionable list members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Send Appointment Invitation URL Email flow screen component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_send_appt_invt_url_email.jpg)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.551724137931032%">
          <col style="width:48.275862068965516%">
          <col style="width:30.17241379310344%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58345e77">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58345e80">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58345e83">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e77 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e80 ">Use underscores and alphanumeric characters without spaces. Begin the name with
              a letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Send Appointment Invitation to Actionable List Members flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e77 ">Actionable List Member IDs List</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e80 ">A comma-delimited list of actionable list member IDs to email the appointment
              invitation URL to.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Send Appointment Invitation to Actionable List Members flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e77 ">Appointment Invitation ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e80 ">The ID of the generated appointment invitation URL.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Send Appointment Invitation to Actionable List Members flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e77 ">Email Template Record</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e80 ">The record of the email template that includes the appointment invitation URL
              to send to the actionable list members.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Record</li>

                <li>Used in: Send Appointment Invitation to Actionable List Members flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e77 ">Actionable List Member IDs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e80 ">A collection of the actionable list member IDs selected by the user.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d58345e83 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: Array</li>

                <li>Used in: Send Appointment Invitation to Actionable List Members flow</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>