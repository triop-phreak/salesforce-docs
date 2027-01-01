---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a45e0953d9f4e5cf732506dd7a4fb2a66cc79e836a11078713f4ff118c712e78
title: "Flow Screen Component: Review Service Appointment"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_review_srvc_appt.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_review_srvc_appt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cb95a008dbceae33f72d3f1651f6890e7158185351be4c4ddf8fa4406e30e6b
description: Enables guest users to view a service appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Review Service Appointment

Enables guest users to view a service appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Image of the screen that enables guest users to view a service appointment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_review_service_appointment.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.78649237472767%">
          <col style="width:53.59477124183007%">
          <col style="width:24.618736383442265%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25451e74">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25451e77">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25451e80">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">Use underscores and alphanumeric characters without spaces. Begin the name with
              a letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound and inbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Appointment Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p style="margin-bottom:0;">The selected appointment type.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Contact ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">This attribute isn’t used.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Parent Record ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>Don't set a value for this attribute for inbound guest flows.</p>
              <p>In inbound guest flows, a lead is created and its ID is used as the parent record
                ID. If this value is set, the lead passed to the Save Appointment action isn’t
                used and the value set for this attribute is used.</p>
              <p style="margin-bottom:0;">If you want to set a value for this attribute, supported values are account ID,
                case ID, opportunity ID, and lead ID.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment Additional Information</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p style="margin-bottom:0;">The additional information for the service appointment. Users can’t edit this
                information from the screen.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The city of the service territory.</p>
              <p style="margin-bottom:0;">Example: San Francisco</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment Comments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">The comments for the service appointment. Users can’t edit this value from the
              screen.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment Country</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The country of the service territory.</p>
              <p style="margin-bottom:0;">Example: United States</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment End Date and Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The end time of the time slot.</p>
              <p>Format: MM/DD/YYYY, hh:mm AM/PM</p>
              <p style="margin-bottom:0;">Example: 2021-06-14T19:30:00Z</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment Postal Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The postal code of the service territory.</p>
              <p style="margin-bottom:0;">Example: 94105</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment Start Date and Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The start time of the time slot. If a value is set, a time slot that starts at
                this time is selected by default.</p>
              <p>Format: MM/DD/YYYY, hh:mm AM/PM</p>
              <p style="margin-bottom:0;">Example: 6/8/2021, 7:00 PM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The state of the service territory.</p>
              <p style="margin-bottom:0;">Example: CA</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment Street</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The street of the service territory.</p>
              <p style="margin-bottom:0;">Example: 415 Mission St.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Resource ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The ID of the service resource.</p>
              <p style="margin-bottom:0;">Example: 0Hnxx0000004DiiCAE</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Territory ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The ID of the service territory.</p>
              <p style="margin-bottom:0;">Example: 0Hhxx0000004DUuCAM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Work Type Group ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The ID of the work type group.</p>
              <p style="margin-bottom:0;">Example: 0VSxx0000004D0GGAU</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Additional Field Values</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The values of attributes of this screen in JSON format. It’s passed to the save
                appointment action as input in predefined flows.</p>
              <p style="margin-bottom:0;">This attribute’s value is auto-populated.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Anonymous Booking Selected</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">This attribute isn’t used.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Enable Guest User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>Indicates whether the component is used in a guest flow. Always set this value to
                true when using this component for inbound guest flows so that a lead is properly
                generated.</p>
              <p>If the value is set to false, the Personal Details section doesn’t appear and the
                optional attendees section appears. The phone, email, parent record id, and
                account id fields also appear.</p>
              <p>When this value is true, the flow runs in a guest context, and the Phone and
                Email fields from the service appointment page layout are always suppressed on the
                Review Service Appointment screen, regardless of the field-level security or page
                layout set for those fields. Guest users enter their contact information in the
                Personal Details section instead, which uses the Lead fields First Name, Last
                Name, Email, Phone, and Company. There’s no supported way to show the service
                appointment’s own Phone and Email fields to guest users.</p>
              <p>If a value isn't set, false—the default value—is used.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Lead</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">The lead object used to populate the First Name, Last Name, Email, Phone, and
              Company fields in the Personal Details section. To render the Personal Details
              section for guest users, grant the Guest User profile read access to these Lead
              fields.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input and output</li>

                <li>Data type: Lead</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Optional service resource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>This attribute isn’t used in guest flows.</p>
              <p style="margin-bottom:0;">A list of comma-separated IDs of resources to add to a service appointment. </p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Save Error Message</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>Any error message generated when saving the appointment.</p>
              <p style="margin-bottom:0;">In predefined flows, these error messages are generated in the Save Appointment
                action.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Scheduling Policy</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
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

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The values of all the service appointment attributes.</p>
              <p>You can use this attribute to set service appointment field values instead of
                setting them separately. You can also set values of fields that are unavailable on
                the Review Screen.</p>
              <p>You can set values for these fields:</p>
              <ul>
                <li>Parent Record ID</li>

                <li>Appointment Type</li>

                <li>Additional Information</li>

                <li>Service Appointment City</li>

                <li>Service Appointment Comments</li>

                <li>Service Appointment Country</li>

                <li>Service Appointment Postal Code</li>

                <li>Service Appointment Street</li>

                <li>Service Territory ID</li>

                <li>Work Type ID</li>

                <li>Phone</li>

                <li>Email</li>

                <li>Province</li>

                <li>Service Appointment Start Date and Time</li>

                <li>Service Appointment End Date and Time</li>

              </ul>
              <p>To populate this field:</p>
              <ol>
                <li>Create a service appointment record with these values:<ul>
                    <li>Resource type: Variable</li>
                    <li>Data type: Record</li>
                    <li>Object: ServiceAppointment</li>
                  </ul>
                </li>

                <li>Add a getRecord action, and then use the response to populate this value.</li>

              </ol>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Some of the fields—such as Phone, Email, and Province—don’t
                    appear on the screen.</div>
                </div>
              </div>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: ServiceAppointment</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Appointment ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">This attribute isn’t used.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Service Resources</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">This attribute isn’t used.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Show Service Resource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>Indicates whether to show the Service Resources screen.</p>
              <p>If a value isn't set, true—the default value—is used.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Time Slot is Changed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">This attribute isn’t used.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Time Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">
              <p>The time zone according to which the appointment start time and end time are
                shown. If a value isn't set, the appointment start time and end time are shown
                according to the user's locale time zone.</p>
              <p>Here’s the <a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_timezone.htm&amp;type=5&amp;language=en_US" target="_blank">list</a> of accepted time zone values.</p>
              <p style="margin-bottom:0;">Example: America/Los_Angeles</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Validations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">Any error messages in the component. This value is auto-populated. For example,
              the attribute stores the error message that’s generated when a user enters an
              incorrect email address.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e74 ">Work Type ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e77 ">This attribute isn’t used.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d25451e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound New Guest Appointment</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Unofficial SF_: Build your own appointment review screen](https://unofficialsf.com/build-your-own-appointment-review-screen/)
- [_Unofficial SF_: Pre-filling values on the Appointment Review Screen](https://unofficialsf.com/pre-filling-values-on-the-appointment-review-screen/)