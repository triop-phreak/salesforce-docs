---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2e42d799d55055bd72583c36d40df9c46dbe371f2bae8bedb78cb2d120be3a1
title: "Flow Screen Component: Appointment Booking Invitation Details"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_appt_booking_invitation_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_appt_booking_invitation_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02fba468f3f73cb64641f6b6a7ce92ee6b72dc9eb8ef311499cfc22af902d82a
description: With this component, users can specify the details of an appointment invitation.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Appointment Booking Invitation Details

With this component, users can specify the details of an appointment invitation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Screen that let users specify invitation details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_appointment_booking_invitation_details.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.18213058419244%">
          <col style="width:38.83161512027491%">
          <col style="width:43.986254295532646%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32454e75">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32454e78">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32454e81">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e75 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e78 ">Use underscores and alphanumeric characters without spaces. Begin the name with a
              letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e75 ">Active</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e78 ">Indicates whether the appointment invitation is active.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: Boolean</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e75 ">Appointment Booking End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e78 ">
              <p>End date of the availability for an appointment booking.</p>
              <p>Format:
                MM/DD/YYYY</p>
              <p style="margin-bottom:0;">Example:
                04/21/2022</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: Date</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e75 ">Appointment Booking Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e78 ">
              <p>Start date of the availability for an appointment booking.</p>
              <p>Format:
                MM/DD/YYYY</p>
              <p style="margin-bottom:0;">Example:
                04/04/2022</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: Date</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e75 ">Invitation URL Expiration Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e78 ">
              <p>Date on which the invitation URL expires.</p>
              <p>Format:
                MM/DD/YYYY</p>
              <p style="margin-bottom:0;">Example:
                04/15/2022</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d32454e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: Date</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>