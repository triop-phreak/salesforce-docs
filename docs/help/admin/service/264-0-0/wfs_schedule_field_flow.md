---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 760efb7c906628c457bb7a02a622d4503308ad5219954ee64dc1d4b09071342f
title: Schedule, Reschedule, and Cancel Field Appointments with a Scheduling Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_schedule_field_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_schedule_field_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5c75f1db829fd29704414c45260d7bff32c774940e2c53cfdb3b754db58e0e1
description: Manage field appointments to address your business needs. Use a scheduling flow to schedule, reschedule, or cancel a field appointment where a service resource travels to the customer’s location.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Schedule, Reschedule, and Cancel Field Appointments with a Scheduling Flow

Manage field appointments to address your business needs. Use a scheduling flow to schedule, reschedule, or cancel a field appointment where a service resource travels to the customer’s location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10812e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10812e67 ">To schedule, reschedule, or cancel field appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10812e67 ">Workforce Scheduling Field Resource OR Workforce Scheduling Dispatcher</td>

          </tr>
        </tbody>
      </table>

Field appointments require a service resource to travel to the customer, so the scheduling flow works with the customer’s address and service territory. A service territory defines the area in which service resources serve customers, and the operating hours on the service territory define the time zone for the slots. The scheduling flow operating hours, resource availability, and Account operation hours are used to validate the visiting hours for when a service can be provided for an account. The scheduling flow ranks candidate time slots based on scheduling considerations defined in your active scheduling policy, such as skills, availability, and travel time. The highest-graded slots receive the Ideal and Recommended tags to help you choose the best option. The [default scheduling policy](https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage_select_default.htm&release=264.0.0&type=5 "Set the org-wide default scheduling policy that Workforce Scheduling uses when scheduling appointments. When field, or both field and on-site scheduling is enabled, Cost Optimized is the default policy.") is defined in Setup under **Workforce Scheduling** | **Scheduling and Optimization** | **Appointment Scheduling Logic** | **Scheduling Policies**. The [default operating hours](https://help.salesforce.com/s/articleView?id=service.wfs_config_scheduling_field_behavior.htm&release=264.0.0&type=5 "Configure org-level defaults for how Workforce Scheduling schedules field appointments, such as due dates, status transitions, sliding, pinning, and travel time.") for the slot windows, used to generate time slots, are defined in Setup under **Workforce Scheduling** | **Scheduling and Optimization** | **Scheduling and Optimization Settings**. You can select a different policy in the flow. The scheduling flow also uses data from related records, including Preferred Resource, Visiting Hours, Excluded Resource, Required Resource, and Entitlement. You don’t enter this data in the flow. For visits, the flow derives this data from the Account. For service appointments, it pulls the data from the Account, Asset, or Location. The Visit record shows a related list of the derived resource preferences, which points to the resource preferences on the Work Order.

Add the appropriate Workforce Scheduling flow and appointment components to supported record pages and actions. In Flow Builder, clone the standard flows to customize fields, default values, and screens.

#### See Also

- [Create Work Types in Salesforce Go](https://help.salesforce.com/s/articleView?id=service.wfs_create_work_types.htm&release=264.0.0&type=5 "Define the types of work that your team performs, including how long each one takes and which scheduling methods it supports.")
- [Create Work Types From the Record Page](https://help.salesforce.com/s/articleView?id=service.wfs_create_work_types_record_page.htm&release=264.0.0&type=5 "Define the types of work that your team performs, including how long each one takes and which scheduling methods it supports.")

## Schedule a Field Appointment

Schedule a new field appointment (visit) for a customer. The scheduling flow assigns a qualified resource who travels to the customer’s location.

1. Navigate to the Case or Application Form record page from which you want to schedule an appointment.
2. Select the record.
3. Click **Schedule New Appointment**.
4. Select a Work Type. The work type defines the type of work being performed (for example, annual maintenance, consultation, home inspection, or installation) and determines the requirements for completing it, such as required skills, duration type, due date, and estimated duration.
5. Under Appointment Details, set the Scheduling Method to **Field**.
    
    The methods displayed here are controlled by the associated work type and its scheduling method. For more information, see [Create Work Types in Salesforce Go](https://help.salesforce.com/s/articleView?id=service.wfs_create_work_types.htm&release=264.0.0&type=5 "Define the types of work that your team performs, including how long each one takes and which scheduling methods it supports.").
6. Enter the appointment details.
    
    - Customer Address: the address where the appointment takes place.
    - Service Territory: the territory that covers the customer’s address. The scheduling flow uses the territory to match resources who work in the area.
    - Earliest Start Permitted: the earliest date the appointment can begin. Defaults to today.
    - Due Date: the latest date the appointment can be completed. This is taken from the work type. If it doesn’t exist, the org level setting is used.
    - Subject: a brief summary of the work.
    - If the scheduling object is Visit, Visit Priority: **Low**, **Medium**, **High**, or **Critical**. This is mapped to a numeric priority behind the scenes.
    - If the scheduling object is Visit, Special Instructions: access codes, safety hazards, or other notes the resource needs at the location.
7. Click **Next**.
8. Select a time slot from the graded list of available slots.
9. The list is sorted by grade by default, with the highest-scoring slots at the top. To sort chronologically instead, select **Sort by Time**.
10. To narrow the list, apply **Filter by Date**.
11. To score slots against a different policy, change the **Scheduling Policy** to rerun the search.
12. The Ideal tag marks the highest-graded slot or slots. The Recommended tag marks slots that share the next-highest distinct grade.
13. If no slots are available, switch to a different scheduling policy, or click **Back** and adjust the Earliest Start Permitted or Due Date, and rerun the search.
14. Select a time slot and click **Next**.
15. Verify the account (customer information), and the date and time. The Auto-Assigned To value indicates that the resource is assigned automatically when the appointment is scheduled.
16. Click **Confirm & Schedule**.

The scheduling flow creates the Visit and its underlying scheduling records (Service Appointment and Work Order), assigns a qualified resource, and updates the resource’s schedule. A confirmation appears on-screen, and the customer receives a notification.

## Reschedule a Field Appointment

Change the time slot of an existing field appointment. The scheduling flow reschedules the appointment.

1. From the Visit record, or from the field appointment in the Operations Console, click **Change Time Slot**.
2. Under Original Appointment Details, confirm the work type, date range, and slot duration.
3. Under New Time Slot, select a slot from the graded list. The same Scheduling Policy, sort, and filter controls from the initial scheduling flow are available here.
4. Click **Confirm & Reschedule**.

The scheduling flow updates the appointment with the new time slot and reassigns the resource if needed. A confirmation appears on-screen, and the customer receives a notification.

## Cancel a Field Appointment

Cancel a field appointment when it’s no longer needed. The scheduling flow releases the resource’s time and notifies the customer.

The cancelled appointment’s status is set by the org-level default status setting. For more information, see [Set Default Statuses for Categories](https://help.salesforce.com/s/articleView?id=service.wfs_set_default_statuses_categories.htm&release=264.0.0&type=5 "Set the default service appointment status that scheduling applies at each stage of an appointment's lifecycle.").

1. From the Visit record, or from the field appointment in the Operations Console, click **Cancel Appointment**.
2. Enter a Cancellation Reason.
3. Optionally, add notes with additional context.
4. Click **Cancel Appointment**.

The appointment is removed from the Gantt, the assigned resource’s schedule frees up, and the customer receives a notification with the cancellation reason.