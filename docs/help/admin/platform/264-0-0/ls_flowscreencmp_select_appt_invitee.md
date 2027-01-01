---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc2dfd7bd9423b9070dcf6436204e3b4586160ca5e6eef11feb10dbc2df875a8
title: "Flow Screen Component: Select Appointment Invitee"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_select_appt_invitee.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_appt_invitee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7169f3347107161b3d29ca8e5a8234edf7f17c3c8e99ebd65d40522425105fba
description: With this component, users can select a service resource for an appointment invitation.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Select Appointment Invitee

With this component, users can select a service resource for an appointment invitation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Screen that let users selecct a service resource](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_select_appointment_invitee.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.18213058419244%">
          <col style="width:38.83161512027491%">
          <col style="width:43.986254295532646%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18830e74">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18830e77">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18830e80">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d18830e74 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18830e77 ">Use underscores and alphanumeric characters without spaces. Begin the name with a
              letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d18830e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d18830e74 ">Primary Service Resource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18830e77 ">
              <p>ID of the selected primary service resource.</p>
              <p style="margin-bottom:0;">For example,
                0Hnxx0000004D56CAE.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d18830e80 ">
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