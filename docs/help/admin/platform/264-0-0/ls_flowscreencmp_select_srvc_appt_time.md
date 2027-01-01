---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a804a6f5b43aa60ab0874bbe1e43e6c29c9c4184f50ed1eab470ab2b19828cb
title: "Flow Screen Component: Select Service Appointment Time"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_select_srvc_appt_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_appt_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 182af420d1c2c9a0216e1d69ba21fa21bd9bc4c979661aea3ac6ec40f85faf40
description: Enables users to select a service appointment time.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Select Service Appointment Time

Enables users to select a service appointment time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Image of the screen that enables users to select a service appointment time.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_select_service_appointment_time.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.97402597402597%">
          <col style="width:45.45454545454545%">
          <col style="width:28.571428571428577%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6792e74">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6792e77">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6792e80">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">Use underscores and alphanumeric characters without spaces. Begin the name with
              a letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound and inbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Active</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Indicates whether the appointment invitation is active.</p>
              <p style="margin-bottom:0;">This attribute can
                also be modified after the invitation URL is created.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Anonymous Booking Selected</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Indicates whether a user selected the Anonymous Booking option.</p>
              <p>If the value is set to true, available time slots for service resources in the
                specified service territory are shown. When a user selects a time slot, one of the
                service resources available in the selected time slot is allocated randomly.</p>
              <p>If the value is set to false, only time slots for the specified service resources
                and the specified service territory are shown.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Anonymous booking isn’t supported in flows that modify appointments.</div>
                </div>
              </div>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Appointment Invitation Details</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">JSON string with field-value pairs that map to the flow user's input values for
              an invitation. This string is passed to an invocable action to create an appointment
              invitation.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: String</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Appointment Invitation ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">Appointment invitation ID that's used to create an appointment booking.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Appointment Invitee Details</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">JSON string with field-value pairs that map to the flow user's input values for
              an invitee. This string is passed to an invocable action to create an appointment
              invitee.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: String</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Change primary assigned resource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>This attribute is used only if Multi-Resource Scheduling is enabled.</p>
              <p>Indicates whether a user clicked the change button. </p>
              <p>In predefined flows, when a user clicks the Change button, the value is set to
                true and the Triage screen is shown.</p>
              <p>If a value isn't set, false—the default value—is used.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.False}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: Boolean</li>

                <li>Used in: All inbound and outbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Correlation Id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The unique ID of the appointment scheduling data. Correlation ID is one of the
                parameters of the ServiceAppointmentRequestInfo class that’s passed to the
                ServiceResourceScheduleHandler Apex interface.</p>
              <p style="margin-bottom:0;">For example, use Correlation Id to identify the system that is calling the
                ServiceResourceScheduleHandler interface implementation. If a value isn’t set, a
                random identifier is passed.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound, outbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Default Time Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The time zone according to which the service resource's available time slots are
                shown. If a value isn't set, the time slots are shown according to the user's
                locale time zone.</p>
              <p>Here’s the <a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_timezone.htm&amp;type=5&amp;language=en_US" target="_blank">list</a> of accepted time zone values.</p>
              <p style="margin-bottom:0;">Example: America/Los_Angeles</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Disable Multi-Resource Scheduling</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Indicates whether multi-resource scheduling is disabled.</p>
              <p>For guest, inbound, and mobile flows, always set this value to true, and then set
                Inbound Scheduling to true.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: All outbound, inbound, and guest flows </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Engagement Channel Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">The engagement channel type related to the service resources that the component
              shows the time slots for.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Filter By Resource IDs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>This attribute is used only for anonymous booking.</p>
              <p>A comma-separated list of resource IDs that are used to filter the time slots. If
                a value is set, the component shows time slots for only these resources.</p>
              <p style="margin-bottom:0;">Example: 0Hnxx0000004DdpCAE, 0Hnxx0000004DscCAE</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Inbound Scheduling</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Indicates whether the component is used in inbound scheduling flow.</p>
              <p>If the component is used for an outbound scheduling flow, set the value to
                false.</p>
              <p>This attribute doesn’t change any elements on the screen. Only when this value is
                set to true, the Disable Multi-Resource Scheduling attribute value is
                considered.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Invitation Flow Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Type of flow in which the component is used. Valid values are: </p>
              <ul>
                <li>InvitationGeneration - the Generate Appointment Invitation flow</li>

                <li>InvitationBooking - the Book Appointment from Invitation flow.</li>

              </ul>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Invitation URL Expiration Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Date on which the invitation expires.</p>
              <p style="margin-bottom:0;">This attribute can also be modified
                after the invitation URL is created.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Date</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Invitation URL Prefix</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">Prefix of the appointment invitation URL. The prefix can either be of a
              community or of a website.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Is Hide Skip</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Indicates whether the Skip Time Slot Selection link is hidden. If this value is
                set to true, the Skip Time Slot Selection link doesn’t appear.</p>
              <p style="margin-bottom:0;">For anonymous bookings, time slot selection can’t be skipped. So, when Anonymous
                Booking Selected is set to true, the Skip Time Slot Selection link isn’t shown
                even if this attribute is set to false.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Number of Resources to Show (Appointment Distribution)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">The maximum number of resources that users can choose from when appointment
              distribution is enabled.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Integer</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Parent Record ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The ID of the parent record that the appointment is being scheduled for.
                Supported values are account ID, case ID, opportunity ID, and lead ID.</p>
              <p style="margin-bottom:0;">Example: 001xx000003GZQFAA4</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound and inbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Resource Availability End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Date after which a service resource can’t be booked for appointments by using
                the invitation URL.</p>
              <p style="margin-bottom:0;">This attribute can also be modified after the invitation URL
                is created.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Date</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Resource Availability Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Date on which a service resource becomes available to book appointments by
                using the invitation URL.</p>
              <p style="margin-bottom:0;">This attribute can also be modified after the invitation
                URL is created.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Date</li>

                <li>Used in: Generate Appointment Invitation and Book Appointment from Invitation
                  flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Scheduling Policy</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The developer name of the scheduling policy that is used by the schedule
                optimizer.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field doesn’t support Salesforce ID.</div>
                </div>
              </div>
              <p style="margin-bottom:0;">Example: default_appointment_scheduling_policy</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Selected End Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The end time of the timeslot.</p>
              <p>If a value is set, a timeslot that ends at this time is selected by default.</p>
              <p>When a user selects a timeslot on the screen, the value is updated based on the
                selected timeslot.</p>
              <p>Format: MM/DD/YYYY, hh:mm AM/PM</p>
              <p style="margin-bottom:0;">Example: 6/8/2021, 7:30 PM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: DateTime</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Selected Start Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The start time of the timeslot. If a value is set, a timeslot that starts at this
                time is selected by default.</p>
              <p>When a user selects a time slot on the screen, the value is updated based on the
                selected timeslot.</p>
              <p>Format: MM/DD/YYYY, hh:mm AM/PM</p>
              <p style="margin-bottom:0;">Example: 6/8/2021, 7:00 PM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: DateTime</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Selected Time Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The time zone selected by the user.</p>
              <p>Here’s the <a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_timezone.htm&amp;type=5&amp;language=en_US" target="_blank">list</a> of accepted Timezone values.</p>
              <p style="margin-bottom:0;">Example:
                America/Los_Angeles</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Service Appointment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>This value is used only if the Select Service Appointment Time is used to modify
                an existing service appointment.</p>
              <p>The ID of the service appointment. </p>
              <p style="margin-bottom:0;">The Select Service Appointment Time component fetches the service resources
                present in the service appointment and shows them if the Service Territory,
                Service Appointment, and Work Type values exist.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Outbound Modify Appointment and Inbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Service Resource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p style="margin-bottom:0;">This attribute is used only if multi-resource scheduling is disabled.</p>
              <p style="margin-bottom:0;">The
                ID of the selected service resource for which time slots are shown.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Outbound Modify Appointment and Inbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Service Resources</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>This attribute is used only if multi-resource scheduling is enabled.</p>
              <p style="margin-bottom:0;">The details of the service resources selected in the Select Service Appointment
                Time component. This value is auto-populated when service resources are selected.
              </p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Service Territory</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The service territory for which time slots appear.</p>
              <p style="margin-bottom:0;">Example: 0Hhxx0000004DUuCAM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Show Time Zone Pick List</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Indicates whether the time zone pick list appears.</p>
              <p>If a value isn't set, false—the default value—is used.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.False}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The date for which time slots appear.</p>
              <p>If the value is empty or set to a date in the past, time slots for the current
                date appear. If the value is set to a future date, time slots for the specified
                date appear.</p>
              <p>If the screen can show time slots for 7 days, then time slots appear for the
                start of the week to the end of the week for the specified date. For example, if
                the date passed is 2021-06-08T19:30:00Z, which is a Tuesday, time slots appear for
                6 June 2021 (Sunday) to 12 June 2021 (Saturday).</p>
              <p>If the screen can only show time slots for one day, time slots appear only for
                the specified date.</p>
              <p>Format: YYYY-MM-DDThh:mm:ssZ</p>
              <p style="margin-bottom:0;">Example: 2021-06-08T19:30:00Z</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Start date for the selected service resources’ skills that are required by the
              work type.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The start date for skills of the service resource.</p>
              <p>Use this attribute to reduce the number of server calls. It's useful when a
                service resource isn’t available for a long time.</p>
              <p>Time slots appear based on the maximum value of this attribute value, Start Date,
                and the current date.</p>
              <p>Format: MM/DD/YYYY, hh:mm AM/PM</p>
              <p style="margin-bottom:0;">Example: 6/8/2021, 7:30 PM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: DateTime</li>

                <li>Used in: All outbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Time Slot is Changed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>Indicates whether the user selected a time slot.</p>
              <p>If a value isn't set,
                false—the default value—is used.</p>
              <p style="margin-bottom:0;">Example:
                {!$GlobalConstant.False}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: Boolean</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Time Slot Preload Multiplier</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>A multiplier that is used to determine the number of days for which time slots
                are fetched by each server call. Supported values are 1 and 2.</p>
              <p>Example, if the screen can show time slots for 7 days and if this value is 2,
                time slots for 14 days (7x2) are fetched by each server call.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_tip.png" alt="Tip"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> If your users generally look at time slots beyond the default dates
                    that appear, set the value to 2 to reduce the number of server calls.</div>
                </div>
              </div>
              <p style="margin-bottom:0;">Example: 1</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Integer</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Validations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The error messages in the Select Service Appointment Time component.</p>
              <p style="margin-bottom:0;">This value is auto-populated. For example, the attribute stores the error message
                that’s generated when a user tries to navigate to the next screen without
                selecting a time slot.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Verification ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The verification ID from the OTP Validation Flow subflow, which confirms that a
                guest user verified their email address.</p>
              <p style="margin-bottom:0;">If guest users run this flow and Email Verification for Guest Users is turned on,
                set this attribute to the <var>verificationId</var> output of the OTP
                Validation Flow subflow. Otherwise, the component can’t show the service resources
                for the guest user’s service appointment.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Modify Guest Service Appointment flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Work Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The work type for which you want to show time slots. Always set a value for this
                attribute if you want to use this component in flows that modify appointments.</p>
              <p>When both Work Type and Work Type Group are specified, time slots for the
                specified work type appear.</p>
              <p>To populate this field:</p>
              <ol>
                <li>Create a work type record with these values:<ul>
                    <li>Resource type: Variable</li>

                    <li>Data type: Record</li>

                    <li>Object: WorkType</li>

                  </ul>
                </li>

                <li>Add a getRecord action, and then use the response to populate this value.</li>

              </ol>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: WorkType</li>

                <li>Used in: Outbound Modify Appointment and Inbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Work Type Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e77 ">
              <p>The work type group for which you want to show time slots.</p>
              <p style="margin-bottom:0;">Example: 0VSxx0000004D0GGAU</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>