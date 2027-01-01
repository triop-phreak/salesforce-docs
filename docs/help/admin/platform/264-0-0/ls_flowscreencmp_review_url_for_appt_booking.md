---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb29225b6d52bea5673d12a6cf3951b9725c9c4153460ec2e8d2cd93fae4acc9
title: "Flow Screen Component: Review URL for Appointment Booking"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_review_url_for_appt_booking.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_review_url_for_appt_booking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db432e88a75b1604066ac1ce543c966bb909af660fcc77aa154ce21c39af4416
description: With this component, users can review the invitation URL that's created for an appointment booking.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Review URL for Appointment Booking

With this component, users can review the invitation URL that's created for an appointment booking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Screen that let users review the generated invitation URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_review_url_for_appointment_booking.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.18213058419244%">
          <col style="width:38.83161512027491%">
          <col style="width:43.986254295532646%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22922e74">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22922e77">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22922e80">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d22922e74 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22922e77 ">Use underscores and alphanumeric characters without spaces. Begin the name with a
              letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d22922e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d22922e74 ">Appointment Invitation ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22922e77 ">Unique identifier that's generated when the appointment invitation is created.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d22922e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d22922e74 ">Appointment Invitation URL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22922e77 ">Invitation URL that's generated when the appointment invitation is created.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d22922e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>