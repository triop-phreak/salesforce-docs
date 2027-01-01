---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3a425b33fd7eb22a510b74ee66a8dceaaa2b1acebb0966f01d2cdda5828134c
title: Customize the Select Appointment Type Screen and the Select Engagement Channel Screen
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_customize_the_select_appointment_type_screen.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_customize_the_select_appointment_type_screen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63658ca3a9edc527b108e61f6da419e252c758c7da7803bf5b29fea32b11f370
description: By default, Salesforce Scheduler shows the Select Appointment Type screen for users to select appointment mediums from. But if the engagement channels are enabled, then Salesforce Scheduler shows the Select Engagement Channel screen. Learn how to customize the screens and the options that appear on the screens.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Customize the Select Appointment Type Screen and the Select Engagement Channel Screen

By default, Salesforce Scheduler shows the Select Appointment Type screen for users to select appointment mediums from. But if the engagement channels are enabled, then Salesforce Scheduler shows the Select Engagement Channel screen. Learn how to customize the screens and the options that appear on the screens.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Select Appointment Type

![The Select Appointment Type screen with UI elements highlighted and numbered.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_customize_select_appointment_type_screen.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52345e75">UI Element</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52345e78">How to Customize the Element</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="UI Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e75 ">The title (1)</td>

            <td data-label="How to Customize the Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e78 ">
              <a href="https://help.salesforce.com/s/articleView?id=platform.ls_change_labels_in_flow_screens.htm&amp;release=264.0.0&amp;type=5" title="To use your company's terminology, change the tab names and field names of Service Resource, Service Territory, Service Appointments, Work Type Group, and Work Type.">Change Labels in Flow
                Screens</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="UI Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e75 ">The list of appointment types that appear (2)</td>

            <td data-label="How to Customize the Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e78 ">
              <a href="https://help.salesforce.com/s/articleView?id=platform.ls_add_picklist_wt.htm&amp;release=264.0.0&amp;type=5" title="Customize the default appointment types that are available when users create appointments in Salesforce Scheduler.">Customize Default Appointment Types in
                Salesforce Scheduler</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="UI Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e75 ">The preselected appointment type (3)</td>

            <td data-label="How to Customize the Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e78 ">
              <a href="https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_appt_type.htm&amp;release=264.0.0&amp;type=5" title="Enables users to select an appointment type, such as phone, branch, or video call.">Flow Screen Component:
                Select Appointment Type</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="UI Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e75 ">The Select Appointment Type screen</td>

            <td data-label="How to Customize the Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e78 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=platform.ls_add_components_to_salesforce_scheduler_flow_screens.htm&amp;release=264.0.0&amp;type=5" title="Add components to flow screens to display additional information or to capture additional inputs. For example, add labels and logos for branding.">Add Components to
                    Salesforce Scheduler Flow Screens</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=platform.ls_add_validation_rules_to_service_appointment_fields.htm&amp;release=264.0.0&amp;type=5" title="Add validation rules to ensure that user inputs meet your requirements. You can also use validation rules to override the default error messages. For example, you can add a validation rule that enables users to save an appointment only after they enter a subject.">Add
                    Validation Rules to Service Appointment Fields</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=platform.ls_refresh_inputs_on_flow_pages.htm&amp;release=264.0.0&amp;type=5" title="Configure your Salesforce Scheduler flows to ensure that when users go back to a page and make changes during appointment scheduling, the changes are reflected on the subsequent pages. Otherwise, if a user doesn't select the right value on a previous page, they must cancel the scheduling process and start over.">Update Flows to Refresh
                    Inputs</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Select Engagement Channel

![The Select engagement channel screen with UI elements highlighted and numbered.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_customize_select_engagement_channel.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52345e206">Number</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52345e209">UI Element</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52345e212">How to Customize the Element</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e206 ">1</td>

            <td data-label="UI Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e209 ">The list of engagement channels that appear</td>

            <td data-label="How to Customize the Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e212 ">Create and Assign <a href="https://help.salesforce.com/s/articleView?id=platform.ls_engagement_channels.htm&amp;release=264.0.0&amp;type=5" title="Engagement channel types are mediums, such as Phone, Video, and In Person that service resources use to meet customers. Enable the Schedule Appointments Using Engagement Channels setting so that territory managers and service resources can use the engagement channel types and the channel types' junction objects. Territory managers and service resources can define the availability of resources for the engagement channel types by adding one or more channel types to a shift. Salesforce Scheduler shows service resources and resource time slots based on the channel type that a user selects when creating an appointment.">Engagement
                Channels</a></td>

          </tr>
          <tr class="">
            <td data-label="Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e206 ">2</td>

            <td data-label="UI Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e209 ">The icons for engagement channels</td>

            <td data-label="How to Customize the Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e212 ">
              <a href="https://help.salesforce.com/s/articleView?id=platform.ls_create_engagement_channels_types.htm&amp;release=264.0.0&amp;type=5" title="To define engagement channels for service appointments and to add the channels to shifts, create engagement channel types.">Create Engagement Channel
                Types</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e206 ">3</td>

            <td data-label="UI Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e209 ">The names of the engagement channels</td>

            <td data-label="How to Customize the Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e212 ">
              <a href="https://help.salesforce.com/s/articleView?id=platform.ls_create_engagement_channels_types.htm&amp;release=264.0.0&amp;type=5" title="To define engagement channels for service appointments and to add the channels to shifts, create engagement channel types.">Create Engagement Channel
                Types</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e206 ">—</td>

            <td data-label="UI Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e209 ">The Select Engagement Channel screen</td>

            <td data-label="How to Customize the Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d52345e212 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=platform.ls_add_components_to_salesforce_scheduler_flow_screens.htm&amp;release=264.0.0&amp;type=5" title="Add components to flow screens to display additional information or to capture additional inputs. For example, add labels and logos for branding.">Add Components to
                    Salesforce Scheduler Flow Screens</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=platform.ls_add_validation_rules_to_service_appointment_fields.htm&amp;release=264.0.0&amp;type=5" title="Add validation rules to ensure that user inputs meet your requirements. You can also use validation rules to override the default error messages. For example, you can add a validation rule that enables users to save an appointment only after they enter a subject.">Add
                    Validation Rules to Service Appointment Fields</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=platform.ls_refresh_inputs_on_flow_pages.htm&amp;release=264.0.0&amp;type=5" title="Configure your Salesforce Scheduler flows to ensure that when users go back to a page and make changes during appointment scheduling, the changes are reflected on the subsequent pages. Otherwise, if a user doesn't select the right value on a previous page, they must cancel the scheduling process and start over.">Update Flows to Refresh
                    Inputs</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>