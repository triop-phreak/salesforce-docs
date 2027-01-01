---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7932107f43d6e44fc691481e8168bb533269989e1f3e2f56e3173c7708a3b782
title: Configure Workforce Scheduling Travel Time Buffers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_travel_time_buffers.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_travel_time_buffers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a6d5db61b4ac11872795aad7cf9ae2edd689f68275057155ce7193148f2a214
description: Add a buffer to travel time to account for additional travel-related activities such as parking, security checks, on-site navigation to better schedule your workforce. Configure travel time buffers at the org, service territory, or individual service appointment level to improve the precision of your scheduling operations. Travel time buffers are relevant to field work only.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Configure Workforce Scheduling Travel Time Buffers

Add a buffer to travel time to account for additional travel-related activities such as parking, security checks, on-site navigation to better schedule your workforce. Configure travel time buffers at the org, service territory, or individual service appointment level to improve the precision of your scheduling operations. Travel time buffers are relevant to field work only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12684e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12684e69 ">To configure Workforce Scheduling travel time buffers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12684e69 ">Workforce Scheduling Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12684e69 ">To create a travel time buffer for service appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12684e69 ">Edit on service appointments</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12684e69 ">To create a travel time buffer for service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12684e69 ">Edit on service territories</td>

          </tr>
        </tbody>
      </table>

## Learn About the Travel Time Buffer

With a travel time buffer, you can systematically add extra time to the travel duration calculated for each service appointment. The buffer accounts for additional time required to deliver service to your customers. This ensures that your work plans are more accurate and prevents overbooking workers. Your dispatchers can also view the buffer time when seeing the schedule on the Gantt, by hovering over a service appointment.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_example.png)

Example

Here are situations where a travel time buffer helps you ensure good service.

- In densely populated urban locations such as Manhattan, add a 15 minute travel time buffer to find parking.
- For secure locations, such as army bases, allocate 10 minutes for security checks.
- Account for unpacking specialized equipment.
- Add time to navigate larger sites such as hospitals and airports.

## How the Buffer is Evaluated

Field Service applies the first non-zero buffer value it finds in this order.

1. Service Appointment: `TravelTimeBuffer` field on the Service Appointment record.
2. Service Territory: `TravelTimeBuffer` field on the Service Territory record.
3. Org-Wide Default: Default `Travel Time Buffer` setting configured under **Workforce Scheduling** | **Scheduling and Optimization** | **Scheduling and Optimization Settings** | **Field Scheduling**.

The buffer time isn’t cumulative and the highest priority buffer value overrides other values.

For accurate reporting and cost analysis, Salesforce copies the specific buffer value that was applied (based on the hierarchy) to a dedicated field on the `Assigned Resource` record. This allows dispatchers to differentiate actual driving time from buffer time when analyzing KPIs.

## Considerations

Note these considerations about the travel time buffer.

- If the calculated travel time is zero, the buffer isn’t applied. For example, consecutive same-site appointments, offsite appointments.
- Buffers aren’t applied to resource absences, lunch breaks, or travel back to the home base at the end of a shift.
- The maximum buffer value that you can specify is 120 minutes.

## Set Up a Travel Time Buffer

Set a travel time buffer at the service appointment, service territory, or org-wide level.

### Set Up a Travel Time Buffer on Service Appointments

Apply a specific travel time buffer directly to a service appointment. This value overrides any buffer set on the service territory or org.

1. From the App Launcher, find and select **Service Appointments**.
2. Navigate to the service appointment record that you want to configure.
3. Find the **Travel Time Buffer (in minutes)** field and click the **Edit** icon.
4. Enter the desired buffer time in minutes (0-120).
5. **Save** the service appointment record.

When this service appointment is scheduled, the value entered in the **Travel Time Buffer (in minutes)** field is added to the calculated travel time. This total time is used for scheduling and reflects on the Gantt tooltip. The buffer value is also copied to the related Assigned Resource record.

### Set Up a Travel Time Buffer for Service Territories

Configure a default travel time buffer for all service appointments in a specific service territory. This buffer is applied unless a specific buffer is set directly on the Service Appointment record.

1. From the App Launcher, find and select **Service Territories**.
2. Select the Service Territory record that you want to configure.
3. Find the **Travel Time Buffer (in minutes)** field and click the **Edit** icon.
4. Enter the desired buffer time in minutes (0-120).
5. **Save** the Service Territory record.

Service appointments within this territory automatically have this buffer added to their calculated travel time unless a different buffer is specified on the individual service appointment record. This buffer shouldn’t be applied to capacity limit calculations. It’s recommended to account for buffer time when entering the average travel time per territory.

Manually changing the buffer value on a Service Territory doesn’t automatically recalculate travel times for already scheduled appointments within that territory. When a scheduling operation occurs, the new value is calculated.

### Set Up an Org-Wide Default Travel Time Buffer

Configure a default travel time buffer that applies across your entire org. This org-wide buffer is used only when no specific buffer is defined at the service appointment or service territory level.

Any service appointment that doesn’t have a buffer defined on its own record or on its service territory uses this org-wide default buffer value during scheduling calculations. To set the org-wide default travel time buffer, see [Configure Scheduling Behavior for Field Work in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_config_scheduling_field_behavior.htm&release=264.0.0&type=5 "Configure org-level defaults for how Workforce Scheduling schedules field appointments, such as due dates, status transitions, sliding, pinning, and travel time.").