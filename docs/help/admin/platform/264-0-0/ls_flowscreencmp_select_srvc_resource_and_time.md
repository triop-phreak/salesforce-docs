---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05df180729a3a8c24fabdf4157276ecba721b7a355652764ad98a73e67fb1ac2
title: "Flow Screen Component: Select Service Resource and Service Appointment Time"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_select_srvc_resource_and_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_resource_and_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c6decc72041ada45ca60df45e676136d5a5dc1cab924fbcda1074e4d2bad832
description: Enables users to select a service resource (appointment attendee) and an appointment time.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Select Service Resource and Service Appointment Time

Enables users to select a service resource (appointment attendee) and an appointment time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Image of the screen that enables users to select a service resource and an appointment time.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_select_service_resource_and_service_appointment_time.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note The screen shows up to 10 service resources who are available for the next 31 days. If you’re using appointment distribution, you can modify the limit to show service resources by using the Number of Resources to Show (Appointment Distribution) attribute.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Users must select a time slot to continue. If a user tries to go to the next screen without selecting a time slot, the component shows an error message and the flow doesn’t advance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.48837209302326%">
          <col style="width:53.25581395348837%">
          <col style="width:23.25581395348837%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49650e83">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49650e86">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49650e89">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">Use underscores and alphanumeric characters without spaces. Begin the name with
              a letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Anonymous Booking</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>Indicates whether anonymous booking is enabled.</p>
              <p>If the value is set to true, the Anonymous Booking option appears. If users
                select this option, a service resource is assigned automatically when users select
                a time slot.</p>
              <p>If a value isn't set, false—the default value—is used.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Anonymous Booking Selected</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>Indicates whether a user wants a service resource to be assigned
                automatically.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> Always specify a value for this field.</div>
                </div>
              </div>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: Boolean</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Correlation Id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The unique ID of the appointment scheduling data. Correlation ID is one of the
                parameters of the ServiceAppointmentRequestInfo class that’s passed to the
                ServiceResourceScheduleHandler Apex interface.</p>
              <p style="margin-bottom:0;">For example, use Correlation Id to identify the system that is calling the
                ServiceResourceScheduleHandler interface implementation. If a value isn’t set, a
                random identifier is passed.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li> Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Default Time Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The time zone according to which the service resource's available slots appear.
                If a value isn't set, time slots appear according to the time zone of the user
                running the flow.</p>
              <p>See <a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_timezone.htm&amp;type=5&amp;language=en_US" target="_blank">Supported Time
                  Zones</a>.</p>
              <p style="margin-bottom:0;">Example: America/Los_Angeles</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Filter By Resource IDs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>A comma-separated list of resource IDs.</p>
              <p>If a value is set, the component shows only available resources from this
                list.</p>
              <p>If a value is set for this attribute and Anonymous Booking is set to
                {!$GlobalConstant.True}, when a user selects the Anonymous Booking option, the
                screen shows time slots for only these resources.</p>
              <p style="margin-bottom:0;">Example: 0Hnxx0000004DdpCAE, 0Hnxx0000004DscCAE</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Inbound Scheduling</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>Indicates whether a screen is used in inbound scheduling flow.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> Always set the value to true.</div>
                </div>
              </div>
              <p>This attribute doesn’t
                change any elements on the screen but takes care of the other conditions on the
                screen.</p>
              <p>If a value isn't set, false—the default value—is
                used.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Number of Resources to Show (Appointment Distribution)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The maximum number of resources that are available for users to choose from
                when appointment distribution is enabled.</p>
              <p style="margin-bottom:0;">If a value isn't set, the component
                shows a maximum of 10 resources. To get good performance, set the value to 10 or
                less.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Integer</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Parent Record ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The ID of the parent record for which the appointment is being scheduled.
                Supported values are account ID, case ID, opportunity ID, and lead ID.</p>
              <p style="margin-bottom:0;">Example: 001xx000003GZQFAA4</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All inbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Scheduling Policy</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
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

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Selected End Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The end time of the time slot. If a value is set, a time slot that ends at this
                time is selected by default.</p>
              <p>When a user selects a time slot on the screen, the value is updated based on the
                selected time slot.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="ls_flowscreencmp_select_srvc_resource_and_time__note_timeslot_info_cleared"><a name="ls_flowscreencmp_select_srvc_resource_and_time__note_timeslot_info_cleared"><!-- --></a><span class="slds-text-title_caps">Important</span> When a user selects a service
                    resource, Salesforce Scheduler clears the selected time slot information.
                    Salesforce recommends that when you use this attribute, you also set a value for
                    the Service Resource attribute to select a default service resource.</div>
                </div>
              </div>
              <p id="ls_flowscreencmp_select_srvc_resource_and_time__dateFormat"><a name="ls_flowscreencmp_select_srvc_resource_and_time__dateFormat"><!-- --></a>Format: MM/DD/YYYY, hh:mm AM/PM</p>
              <p style="margin-bottom:0;">Example: 6/8/2021, 7:30 PM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: DateTime</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Selected Start Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The start time of the time slot. If a value is set, a time slot that starts at
                this time is selected by default.</p>
              <p>When a user selects a time slot on the screen, the value is updated based on the
                selected time slot.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> When a user selects a service
                    resource, Salesforce Scheduler clears the selected time slot information.
                    Salesforce recommends that when you use this attribute, you also set a value for
                    the Service Resource attribute to select a default service resource.</div>
                </div>
              </div>
              <p>Format: MM/DD/YYYY, hh:mm AM/PM</p>
              <p style="margin-bottom:0;">Example: 6/8/2021, 7:00 PM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: DateTime</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Selected Time Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The time zone selected by a user.</p>
              <p>See
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_timezone.htm&amp;type=5&amp;language=en_US" target="_blank">Supported Time Zones</a>
              </p>
              <p style="margin-bottom:0;">Example: America/Los_Angeles</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Service Resource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The ID of the selected service resource for which time slots are shown.</p>
              <p>When a user selects a service resource, this value is auto-populated.</p>
              <p style="margin-bottom:0;">Example: 0Hnxx0000004D56CAE</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Service Resource Booking</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>Indicates whether service resource booking is enabled. If the value is set
                to true, the screen shows available resources.</p>
              <p>If the value is set to false,
                the screen doesn’t show available resources. You can set this value to false only
                when you enable anonymous booking.</p>
              <p>If anonymous booking is enabled and if
                this value is set to true, users can either select a service resource or select
                the Automatically assign a service resource option.</p>
              <p>If a value isn't set,
                true—the default value—is used.</p>
              <p style="margin-bottom:0;">Example:
                {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Service Territory</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The ID of the service territory for which available service resources and time
                slots appear.</p>
              <p style="margin-bottom:0;">Example: 0Hhxx0000004DUuCAM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Show service resources by Availability</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>Indicates whether service resources are sorted by availability, with
                earliest available resources shown first.</p>
              <p>Set this value to false only if
                you’re using Appointment Distribution so that service resources are sorted based
                on the assignment policy.</p>
              <p>If a value isn't set, true—the default
                value—is used.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Show Time Zone Pick List</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>Indicates whether the time zone picklist appears.</p>
              <p>If a value isn't set,
                false—the default value—is used.</p>
              <p style="margin-bottom:0;">Example:
                {!$GlobalConstant.False}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The date for which time slots appear.</p>
              <p>If the value is empty or set to a date in the past, time slots for the current
                date appear. If the value is set to a future date, time slots for the specified
                date appear.</p>
              <p>If the screen can show time slots for 7 days, then time slots appear for the
                start of the week to the end of the week for the specified date. For example, if
                the date passed is 2021-06-08T19:30:00Z, which is a Tuesday, time slots appear for
                6 June 2021 (Sunday) to 12 June 2021 (Saturday).</p>
              <p>If the screen can show time slots for only one day, time slots appear only for
                the specified date.</p>
              <p>Format: YYYY-MM-DDThh:mm:ssZ</p>
              <p style="margin-bottom:0;">Example: 2021-06-08T19:30:00Z</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Time Slot Preload Multiplier</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>A multiplier that is used to determine the number of days for which time slots
                are fetched by each server call. Supported values are 1 and 2.</p>
              <p>For example, if the screen can show time slots for 7 days and if this value is 2,
                time slots for 14 days (7x2) are fetched by each server call.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_tip.png" alt="Tip"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> If your users generally look at time slots beyond the default dates
                    that appear, set the value to 2 to reduce the number of server calls.</div>
                </div>
              </div>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Integer</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Validations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The error messages in the Select Service Resource and Service Appointment Time
                component.</p>
              <p style="margin-bottom:0;">This value is auto-populated. For example, the attribute stores the error message
                that’s generated when a user tries to navigate to the next screen without
                selecting a time slot.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e83 ">Work Type Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e86 ">
              <p>The ID of the work type group for which the screen shows service resources and
                time slots.</p>
              <p style="margin-bottom:0;">Example: 0VSxx0000004D0GGAU</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d49650e89 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All inbound and guest flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>