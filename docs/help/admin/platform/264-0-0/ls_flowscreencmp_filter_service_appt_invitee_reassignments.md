---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d395ec2e7afbfcda5b5f0f8f873b25a1aefb663ac0ff84aa32759d113b067698
title: "Flow Screen Component: Filter Service Appointment Reassignments"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_filter_service_appt_invitee_reassignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_filter_service_appt_invitee_reassignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dff319abe45c6d82c8f89a391bd713e99f01e2c7ab05193dc77acb940156fd1
description: With this component, users can specify the criteria for bulk reassignment of service appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Filter Service Appointment Reassignments

With this component, users can specify the criteria for bulk reassignment of service appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Filter Service Appointment Reassignments flow screen component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponent_filter_service_appointment_reassignments.jpg)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.18213058419244%">
          <col style="width:38.83161512027491%">
          <col style="width:43.986254295532646%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33082e77">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33082e80">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33082e83">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e77 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e80 ">Use underscores and alphanumeric characters without spaces. Begin the name with a
              letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e77 ">Current Service Resource ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e80 ">As input, the default ID of a service resource for which service appointments are to
              be modified (Optional). As output, the ID of the user-selected service resource for which
              the service appointments are to be modified.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e83 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e77 ">Preferred Service Resource ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e80 ">The ID of the preferred service resource whom the service appointments are to be
              reassigned. </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e83 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: String</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e77 ">Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e80 ">The start date of the date range to search service appointments.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e83 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: Date</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e77 ">End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e80 ">The end date of the date range to search service appointments.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e83 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: Date</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e77 ">Service Territory ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e80 ">The ID of the service territory associated with the service appointments that are to
              be modified.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e83 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: String</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>