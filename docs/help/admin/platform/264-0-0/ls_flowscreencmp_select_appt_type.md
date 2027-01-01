---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 240d661b754e1cad87c495bf365cb96887becceee9b994472c1f7086452aa36a
title: "Flow Screen Component: Select Appointment Type"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_select_appt_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_appt_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccef2ebe94345381b8f1ed1e1e176705b07fa3d0e5749a9d6500901997a30ed5
description: Enables users to select an appointment type, such as phone, branch, or video call.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Select Appointment Type

Enables users to select an appointment type, such as phone, branch, or video call.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Image of the screen that enables users to select an appointment type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_select_appointment_type.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.18213058419244%">
          <col style="width:38.83161512027491%">
          <col style="width:43.986254295532646%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51178e75">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51178e78">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51178e81">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e75 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e78 ">Use underscores and alphanumeric characters without spaces. Begin the name with a
              letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound and inbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e75 ">Appointment Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e78 ">
              <p>The name of the appointment type.</p>
              <p style="margin-bottom:0;">Example: Phone</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e75 ">Engagement Channel Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e78 ">
              <p>The name of the engagement channel type.</p>
              <p style="margin-bottom:0;">Example: Video</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e75 ">Label</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e78 ">This value isn’t used.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e75 ">Work Type Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e78 ">The ID of the work type group.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d51178e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>