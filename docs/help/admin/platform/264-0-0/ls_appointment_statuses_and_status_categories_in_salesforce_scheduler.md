---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37744848295e8d6e0ca2e20da4e7a49ab4480fe3566798b4ff0b258f660f0931
title: Appointment Statuses and Status Categories in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_appointment_statuses_and_status_categories_in_salesforce_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_appointment_statuses_and_status_categories_in_salesforce_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42dd844b139f86e263b55e4270a260a8ec9fcda34d2c999a80ea9aae9d059811
description: Using service appointment statuses, users can track the status of appointments throughout the appointment lifecycle. Each appointment status is mapped to one of the standard, out-of-the-box service appointment status categories. Status categories can be used to create and use custom statuses while maintaining a consistent work classification for tracking and reporting. You can create custom appointment statuses but you can’t create status categories.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Appointment Statuses and Status Categories in Salesforce Scheduler

Using service appointment statuses, users can track the status of appointments throughout the appointment lifecycle. Each appointment status is mapped to one of the standard, out-of-the-box service appointment status categories. Status categories can be used to create and use custom statuses while maintaining a consistent work classification for tracking and reporting. You can create custom appointment statuses but you can’t create status categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The default Salesforce Scheduler statuses map to status categories with the same name.

If you want to change the default status value, edit the status value that you want to use as the default, and then select **Make this value the default for the master picklist**.

Here’s how Salesforce Scheduler uses status categories.

- Salesforce Scheduler shows appointments on the Salesforce calendar based on the status. See [Considerations to Write Appointments to Salesforce Calendar](https://help.salesforce.com/s/articleView?id=platform.ls_considerations_to_write_appointments_to_salesforce_calendar.htm&release=264.0.0&type=5 "Here are some things to keep in mind before you enable the Event Management setting to write Salesforce Scheduler appointments to Salesforce calendar.").
- Salesforce Scheduler shows appointments in the My Appointments utility item based on the status category. See [Add the My Appointments Micro Calendar Console to the Utility Bar](https://help.salesforce.com/s/articleView?id=platform.ls_add_my_appointments_utility_item.htm&release=264.0.0&type=5 "Make viewing past and upcoming appointments easy for service resources and your users by adding the My Appointments micro calendar console to the Salesforce utility bar. The My Appointments micro calendar console isn’t supported on mobile web browsers.").

## Service Appointment Status Categories

This table describes the service appointment status categories in Salesforce Scheduler.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.005602240896359%">
          <col style="width:17.086834733893557%">
          <col style="width:51.9607843137255%">
          <col style="width:16.946778711484594%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52519e114">Status Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52519e117">Appointment Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52519e120">Meaning</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52519e123">Blocks time slot?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Status Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52519e114 ">None</td>

            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Scheduled</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">An appointment is created. This is the default status.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Drop In</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">This value isn’t relevant for drop-in appointments.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Status Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52519e114 ">Checked In </td>

            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Scheduled</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">The customer has arrived at the branch (service territory) for their scheduled
              appointment.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Drop In</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">A drop-in participant is added to an active waitlist. </td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Status Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52519e114 ">Scheduled</td>

            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Scheduled</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">An appointment is created.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Drop In</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">The service resource accepted the drop-in appointment request. </td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Status Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52519e114 ">In Progress</td>

            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Scheduled</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">The service resource is in the meeting.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Drop In</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">The service resource started the drop-in appointment.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Status Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52519e114 ">Completed</td>

            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Scheduled</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">The appointment is complete.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Drop In</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">The service resource ended the drop-in appointment.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Status Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52519e114 ">Cannot Complete</td>

            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Scheduled</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">The service resource canceled the appointment.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Drop In</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">This value isn’t relevant for drop-in appointments.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Status Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52519e114 ">Canceled</td>

            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Scheduled</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">The appointment is canceled, typically before it began.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Appointment Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e117 ">Drop In</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e120 ">A waitlist participant asked the greeter to cancel their drop-in appointment, or the
              greeter or the service resource marked the waitlist participant as no show.</td>

            <td data-label="Blocks time slot?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52519e123 ">No</td>

          </tr>
        </tbody>
      </table>

- **[Create an Appointment Status](https://help.salesforce.com/s/articleView?id=platform.ls_create_an_appointment_status.htm&release=264.0.0&type=5)**  
    Create and map custom appointment statuses to appointment categories. You can create multiple appointment statuses with the same status category, but you can’t map multiple status categories to the same appointment status.