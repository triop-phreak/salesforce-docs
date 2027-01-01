---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 577a5f64d2b8021272e1ae85399fab522fedc4e79f70627f746cb267349ffb02
title: "Flow Screen Component: Review Inbound or Outbound Service Appointment"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_review_in_out_srvc_appt.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_review_in_out_srvc_appt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86a3f12d158f7f3f0ee9abb99d1d5d5e4783a688a2127c7f1940647550554dc2
description: Enables licensed users and community users to view and modify a service appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Review Inbound or Outbound Service Appointment

Enables licensed users and community users to view and modify a service appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Image of the screen that enables licensed users and community users to view and modify a service appointment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_review_inbound_or_outbound_service_appointment.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.762845849802368%">
          <col style="width:53.75494071146245%">
          <col style="width:26.482213438735176%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8265e75">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8265e78">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8265e81">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">Use underscores and alphanumeric characters without spaces. Begin the name with
              a letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data Type: String</li>

                <li>Used in: All outbound and inbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Appointment Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The selected appointment type.</p>
              <p style="margin-bottom:0;">Example: Phone</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound modify appointment and outbound modify appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Contact ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The contact ID of the community user who is booking the service appointment.</p>
              <p>When the Contact ID isn’t set, Contact ID is auto-populated when a value for
                Service Appointment is set.</p>
              <p style="margin-bottom:0;">Example: 003xx000004Wht3AAC</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All inbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Engagement Channel Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The selected engagement channel type.</p>
              <p style="margin-bottom:0;">Example: Video</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound modify appointment and outbound modify appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Parent Record ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The ID of the parent record for which the service resource is selected. Supported
                values are account ID, case ID, opportunity ID, and lead ID.</p>
              <p style="margin-bottom:0;">Example: 001xx000003GZQFAA4</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound modify appointment and outbound modify appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment Additional Information</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p style="margin-bottom:0;">The additional information for the service appointment. Users can’t edit these
                values.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The city of the service territory.</p>
              <p style="margin-bottom:0;">Example: San Francisco</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment Comments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">The comments for the service appointment.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment Country</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The country of the service territory.</p>
              <p style="margin-bottom:0;">Example: United States</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment End Date and Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The end time of the time slot.</p>
              <p>Format: YYYY-MM-DDThh:mm:ssZ</p>
              <p style="margin-bottom:0;">Example: 2021-06-14T19:30:00Z</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment Postal Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The postal code of the service territory.</p>
              <p style="margin-bottom:0;">Example: 94105</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment Start Date and Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The start time of the time slot.</p>
              <p>Format: YYYY-MM-DDThh:mm:ssZ</p>
              <p style="margin-bottom:0;">Example: 2021-06-14T19:00:00Z</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The state of the service territory.</p>
              <p style="margin-bottom:0;">Example: CA</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment Street</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The street of the service territory.</p>
              <p style="margin-bottom:0;">Example: 415 Mission St.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Resource ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The ID of the service resource.</p>
              <p style="margin-bottom:0;">Example: 0Hnxx0000004DiiCAE</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Territory ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The ID of the service territory.</p>
              <p style="margin-bottom:0;">Example: 0Hhxx0000004DUuCAM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Work Type Group ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The ID of the work type group.</p>
              <p style="margin-bottom:0;">Example: 0VSxx0000004D0GGAU</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Additional Field Values</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The values of attributes of this screen in JSON format. It’s passed to the save
                appointment action as input in predefined flows.</p>
              <p>This attribute’s value is auto-populated.</p>
              <p>Example:</p>
              <p style="margin-bottom:0;">{"AdditionalInformation":"","AppointmentType":"","Comments":"","ParentRecordId":"001xx000003GYQxAAO","ServiceTerritoryId":"0Hhxx0000004CIiCAM","ServiceResourceId":"0Hnxx0000004DBYCA2","WorkTypeGroupId":"0VSxx0000004D9wGAE","City":"San
                Francisco","State":"CA","Country":"United
                States","PostalCode":"94105","SchedStartTime":"2021-10-11T08:00:00.000Z","SchedEndTime":"2021-10-11T09:00:00.000Z","Description":"","Subject":"","Phone":"","Email":"","IsAnonymousBooking":false,"isSlotChanged":false}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Anonymous Booking Selected</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>Indicates whether an appointment is scheduled via anonymous booking.</p>
              <p>If the value is set to true, the Anonymous Booking attribute in the Service
                Appointment is set to true.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Optional service resource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>A comma-separated list of service resource IDs that are used to identify
                resources to be marked as optional.</p>
              <p>Here’s how users can add optional resources:</p>
              <ul>
                <li>If multi-resource scheduling is enabled, users can add optional attendees from
                  the Select Service Appointment Time component.</li>

                <li>If multi-resource scheduling is disabled, users can add optional attendees by
                  using the Optional Service Resources lookup field in the review screen.</li>

              </ul>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png" alt="Important"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> If the Service Resources attribute has a value, this field
                      doesn’t appear. And the Service Resources field has a value when multi-resource
                      scheduling is enabled. So, if you want to specify service resources as optional
                      when multi-resource scheduling is enabled:<ul>
                        <li>Don’t set a value for Service Resources in this component.</li>
                        <li>Set a value for Service Resources later but before the save appointment
                          action.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <p style="margin-bottom:0;">Example: 0Hnxx0000004DdpCAE, 0Hnxx0000004DscCAE</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Save Error Message</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">Any error message that is generated when saving the appointment. In predefined
              flows, these error messages are generated in the Save Appointment screen.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Scheduling Policy</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <div>
                <p>The developer name of the scheduling policy that is used by the schedule
                  optimizer.</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field doesn’t support Salesforce ID.</div>
                  </div>
                </div>
              </div>
              <p style="margin-bottom:0;">Example: default_appointment_scheduling_policy</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The values of all the service appointment attributes. In predefined flows that
                modify appointments, the Get Records action is used to fetch the service
                appointment attribute values and store them in this attribute.</p>
              <p>If you’re using this attribute in flows that modify service appointments, set a
                value for this attribute, the Service Resource attribute, and the Work Type Group
                Id attribute. And skip all the other attributes or set empty values for them. </p>
              <p>The subject, description, phone, and email fields aren’t exposed as flow
                variables. You can store those values in the Service Appointment attribute. You
                can use this attribute even in flows that create or show appointments.</p>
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
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If a value is set for attributes directly and by using the Service
                      Appointment attribute, values in the Service Appointment attribute are
                      used.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: ServiceAppointment</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Appointment ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>This attribute is used only in flows that modify service appointments.</p>
              <p>The ID of the service appointment that’s being modified.</p>
              <p style="margin-bottom:0;">Example: 08pxx0000004GNwAAM</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Service Resources</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>A string representation of a JSON object that contains information such as:</p>
              <ul>
                <li>URL of the service resource user profile image</li>

                <li>Service territory member ID</li>

                <li>Indication of whether a service resource is active</li>

                <li>Resource type</li>

                <li>Service resource user record ID</li>

                <li>Service resource ID</li>

                <li>Service resource name</li>

                <li>Attendance type</li>

              </ul>
              <p>In predefined flows, this value is automatically created by the Timeslot screen
                and sent as output. It’s then passed to the review screen as input.</p>
              <p>If you want to create a JSON object without using the timeslot screen, provide
                these details:</p>
              <ul>
                <li>AttendanceType</li>

                <li>Name</li>

                <li>Id (Service Resource ID)</li>

                <li>Resource type</li>

              </ul>
              <p>AttendanceType supports three values: Primary, Required, and Optional.</p>
              <p>Set the AttendanceType attribute if you want to use multi-resource scheduling and
                make some of the resources optional.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can’t use the same minimal service resources value provided as example
                      value in timeslot screen. It's only meant for the review screen.</div>
                  </div>
                </div>
              </div>
              <p style="margin-bottom:0;">Example: [{"Id":"0Hnxx0000004DqjCAE", "Name":"Resource 1",
                "AttendanceType":"Primary"}, {"Id":"0Hnxx0000004D56CAE", "Name":"Resource 2",
                "AttendanceType":"Required"}, {"Id":"0Hnxx0000004DY8CAM", "Name":"Resource 3",
                "AttendanceType":"Optional"}]</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Show Service Resource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>Indicates whether the Service Resources section appears on the review screen.</p>
              <p>If a value isn't set, true—the default value—is used.</p>
              <p style="margin-bottom:0;">Example: {!$GlobalConstant.True}</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Time Slot is Changed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">This attribute isn’t used.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Boolean</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Time Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The time zone according to which the service resource's available time slots
                appear. If a value isn't set, time slots appear according to the time zone of the
                user running the flow.</p>
              <p>Here’s the
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_timezone.htm&amp;type=5&amp;language=en_US" target="_blank">list</a> of accepted
                time zone values.
              </p>
              <p style="margin-bottom:0;">Example: America/Los_Angeles</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Validations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>The error messages in the Review Inbound or Outbound Service Appointment
                component. </p>
              <p style="margin-bottom:0;">This value is auto-populated. For example, the attribute stores the error message
                that’s generated when a user enters an incorrect email address.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e75 ">Work Type ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e78 ">
              <p>This attribute is used only in the flows that modify service appointments.</p>
              <p>The ID for the work type of the service appointment that’s being modified.</p>
              <p style="margin-bottom:0;">Example: 08qxx0000004DDAAA2</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e81 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Inbound Modify Appointment and Outbound Modify Appointment flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>