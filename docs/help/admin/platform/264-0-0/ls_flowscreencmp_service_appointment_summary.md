---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7896b89028c763c204b05fa051bcf0744ea947bf112ef14323185150fe510d6d
title: "Flow Screen Component: Service Appointment Summary"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_service_appointment_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_service_appointment_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 609244f3e6ca103ff119653e57ebc76c00c0b6efc5e8e252ddae0dd9f449cb64
description: Users can review service appointment details and enroll in or unenroll from the service appointment by using the Service Appointment Summary component.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Service Appointment Summary

Users can review service appointment details and enroll in or unenroll from the service appointment by using the Service Appointment Summary component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Page that enables users to view service appointment summary](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponent_service_appointment_summary.jpg)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.18213058419244%">
          <col style="width:38.83161512027491%">
          <col style="width:43.986254295532646%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46119e77">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46119e80">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46119e83">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e77 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e80 ">Use underscores and alphanumeric characters without spaces. Begin the name with a
              letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Required: Yes</li>

                <li>Used in: All flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e77 ">Error Message</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e80 ">The error message to be shown.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Required: No</li>

                <li>Used in: Enroll or Unenroll Service Appointment Attendees flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e77 ">Identifier Token</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e80 ">The appointment token to be used to retrieve service appointment details when a user
              enrolls or attendee status when a user unenrolls.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Required: Yes</li>

                <li>Used in: Enroll or Unenroll Service Appointment Attendees flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e77 ">Lead Information</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e80 ">A JSON string containing field-value pairs of lead record information such as name,
              contact number, company, and email.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e83 "><a name="ls_flowscreencmp_service_appointment_summary__ul_m4k_bnl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_service_appointment_summary__ul_m4k_bnl_3bc">
                <li>Type: Output</li>

                <li>Data type: String</li>

                <li>Required: No</li>

                <li>Used in: Enroll or Unenroll Service Appointment Attendees flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e77 ">Service Appointment Attendee Information</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e80 ">A JSON string containing field-value pairs of the service appointment attendee record
              that was enrolled or unenrolled.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e83 "><a name="ls_flowscreencmp_service_appointment_summary__ul_jh3_cnl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_service_appointment_summary__ul_jh3_cnl_3bc">
                <li>Type: Output</li>

                <li>Data type: String</li>

                <li>Required: No</li>

                <li>Used in: Enroll or Unenroll Service Appointment Attendees flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e77 ">Service Appointment ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e80 ">The ID of the service appointment that the service appointment attendee is to be
              enrolled in or that the service appointment attendee is to be unenrolled from.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e83 "><a name="ls_flowscreencmp_service_appointment_summary__ul_fpm_cnl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_service_appointment_summary__ul_fpm_cnl_3bc">
                <li>Type: Output</li>

                <li>Data type: String</li>

                <li>Required: No</li>

                <li>Used in: Enroll or Unenroll Service Appointment Attendees flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e77 ">Usage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e80 ">The action that the flow user selected to perform. Valid values are Enroll and
              Unenroll.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d46119e83 "><a name="ls_flowscreencmp_service_appointment_summary__ul_kqp_cnl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_service_appointment_summary__ul_kqp_cnl_3bc">
                <li>Type: Output</li>

                <li>Data type: String</li>

                <li>Required: Yes</li>

                <li>Used in: Enroll or Unenroll Service Appointment Attendees flow</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>