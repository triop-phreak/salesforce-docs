---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1ab03a6d2f160f51bcc6ac7c9024d237022220bc9cbf7e4078e823863aa2515
title: "Flow Screen Component: Add Service Appointment Attendees"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_add_service_appointment_attendees.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_add_service_appointment_attendees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 626c3c4f909fc174250f8a63aa25c1e92741dbfc2dc86ce9f5782a708d7f78ee
description: Users can add person account, contact, and lead records as attendees to a service appointment by using the Add Service Appointment Attendees component.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Add Service Appointment Attendees

Users can add person account, contact, and lead records as attendees to a service appointment by using the Add Service Appointment Attendees component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Image of the screen that enables users to add person account, contact, and lead records as attendees](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencmp_add_modify_attendees.jpg)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.18213058419244%">
          <col style="width:38.83161512027491%">
          <col style="width:43.986254295532646%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28364e77">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28364e80">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28364e83">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d28364e77 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28364e80 ">Use underscores and alphanumeric characters without spaces. Begin the name with a
              letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d28364e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Required: Yes</li>

                <li>Used in: Add or Modify Service Appointment Attendees flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d28364e77 ">Attendee Information</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28364e80 ">A JSON string containing field-value pairs of attendee information such as attendee
              ID, email, and name.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d28364e83 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: String</li>

                <li>Required: No</li>

                <li>Used in: Add or Modify Service Appointment Attendees flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d28364e77 ">Service Appointment ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28364e80 ">The ID of the service appointment record that the attendee is to be added to.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d28364e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Required: Yes</li>

                <li>Used in: Add or Modify Service Appointment Attendees flow</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>