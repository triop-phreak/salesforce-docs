---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c70d549fe46940b1693f13f0515344f0f56c39294a14a4b698cca9fbf469d01
title: "Flow Screen Component: Service Appointment Confirmation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_srvc_appointment_confirmation.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_srvc_appointment_confirmation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8f3229db465b2dac86cecdb08866e55cf91357ad9bf241e29eb090c51a3d9c2
description: Users can use the Service Appointment Confirmation component to show the confirmation and summary information for a service appointment based on its action status.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Service Appointment Confirmation

Users can use the Service Appointment Confirmation component to show the confirmation and summary information for a service appointment based on its action status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Service Appointment Confirmation screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_srvc_appointment_confirmation.jpg)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.18213058419244%">
          <col style="width:38.83161512027491%">
          <col style="width:43.986254295532646%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12189e77">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12189e80">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12189e83">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">Use underscores and alphanumeric characters without spaces. Begin the name with a
              letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Required: Yes</li>

                <li>Used in: All outbound and inbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Action Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">
              <p>The status of the action. Valid values include InvalidInvitation, InactiveInvitation,
                ExpiredInvitation, ALMUpdateFailed, ALInvitationConfirm, Canceled, Group, Enroll, Unenroll,
                and NoSeatsLeft. </p>
              <p style="margin-bottom:0;">For example, if the status is ALInvitationConfirm, then the flow screen
                component shows the message that the appointment invitation is created
                successfully.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_ngn_d3l_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_ngn_d3l_3bc">
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Required: No</li>

                <li>Used in: All flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Cancel Appointment Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">Indicates whether the component is used in the Inbound Cancel Appointment flow (true)
              or not (false).</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: Boolean</li>

                <li>Required: No</li>

                <li>Used in: All flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Created Record Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">The number of records that were created. </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_mqv_kjl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_mqv_kjl_3bc">
                <li>Type: Input</li>

                <li>Data type: Integer</li>

                <li>Required: No</li>

                <li>Used in: All flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Deleted Record Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">The number of records that were deleted.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_cl1_ljl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_cl1_ljl_3bc">
                <li>Type: Input</li>

                <li>Data type: Integer</li>

                <li>Required: No</li>

                <li>Used in: All flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Experience Site 1 Enrollment URL Prefix</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">The prefix to be used for the group appointment enrollment URL for the first
              experience site.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_dy2_ljl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_dy2_ljl_3bc">
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Required: No</li>

                <li>Used in: Enroll or Unenroll Service Appointment Attendees flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Experience Site 2 Enrollment URL Prefix</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">The prefix to be used for the group appointment enrollment URL for the second
              experience site.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_egg_fkl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_egg_fkl_3bc">
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Required: No</li>

                <li>Used in: Enroll or Unenroll Service Appointment Attendees flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Service Appointment Token</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">An encrypted token that identifies the associated group service appointment. </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_fqj_fkl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_fqj_fkl_3bc">
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Required: No</li>

                <li>Used in: Enroll or Unenroll Service Appointment Attendees flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Total Created Record Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">The total number of records that were submitted to be created.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_rqs_gkl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_rqs_gkl_3bc">
                <li>Type: Input</li>

                <li>Data type: Integer</li>

                <li>Required: No</li>

                <li>Used in: All flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Total Deleted Record Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">The total number of records that were submitted to be deleted.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_g1v_gkl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_g1v_gkl_3bc">
                <li>Type: Input</li>

                <li>Data type: Integer</li>

                <li>Required: No</li>

                <li>Used in: All flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Total Updated Record Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">The total number of records that were submitted to be updated.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_frx_gkl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_frx_gkl_3bc">
                <li>Type: Input</li>

                <li>Data type: Integer</li>

                <li>Required: No</li>

                <li>Used in: All flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Unauthenticated User Invitation URL Prefix</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">The prefix to be used for the unauthenticated users' group appointment enrollment URL. </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_gw1_gkl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_gw1_gkl_3bc">
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Required: No</li>

                <li>Used in: Enroll or Unenroll Service Appointment Attendees flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e77 ">Updated Record Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e80 ">The number of records that were updated. </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12189e83 "><a name="ls_flowscreencmp_srvc_appointment_confirmation__ul_jk1_hkl_3bc"><!-- --></a>
              <ul id="ls_flowscreencmp_srvc_appointment_confirmation__ul_jk1_hkl_3bc">
                <li>Type: Input</li>

                <li>Data type: Integer</li>

                <li>Required: No</li>

                <li>Used in: All flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>