---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 681b403ced58e151beb7929913f40d959cb9f1bd1d5d95ff9352a83f03e37397
title: Attend to Drop-In Customers Using the My Appointments Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_attend_drop_in_participants_using_my_appmnts_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_attend_drop_in_participants_using_my_appmnts_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cf33580177699f76ae69da4dec9d93c45668cd2531af17c31cb8279847a7974
description: Service resources can get notified about and accept drop-in appointments when resources don’t have scheduled appointments or have free time between scheduled appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Attend to Drop-In Customers Using the My Appointments Console

Service resources can get notified about and accept drop-in appointments when resources don’t have scheduled appointments or have free time between scheduled appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57157e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57157e66 ">To view and attend drop-in appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57157e66 ">
              <ul>
                <li>Read, Create, and Edit on Service Appointment and Appointment Category</li>

                <li>Read and Edit on Waitlist</li>

                <li>Read and Edit on Service Resource </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57157e66 ">To turn on Drop In Appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57157e66 ">
              <p>Read and Write on the Service Resource
                record</p>
              <p style="margin-bottom:0;">Read
                and Write on the Waitlist record</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57157e66 ">To accept drop-in appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57157e66 ">Read and Write on the Waitlist record</td>

          </tr>
        </tbody>
      </table>

- For service resources to view and attend drop-in appointments:
    - Add the My Appointments micro calendar console to the utility bar.
        
        For an ideal user experience, we recommend that you modify the default size of the My Appointments console. Set the panel width to 550 and the panel height to 500.
    - Enable the Resource Appointment Sharing setting. The micro calendar console shows the drop-in appointment under the Upcoming tab only after the service resource accepts an appointment request from a waitlist.

In the My Appointments micro calendar console:

- To enable notifications about the drop-in appointments, turn on Drop In Appointments (1).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note The service resource is shown as enrolled in a waitlist only when they turn on Drop In Appointments.
- To view the latest drop-in appointment request, click ![refresh icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_icon_refresh.jpg) (2).
    
    Requests are refreshed every 5 minutes.
- To accept an incoming drop-in request, click **Accept** (3).
    
    After a service resource accepts a drop-in appointment, the appointment is added to the Upcoming tab.
    
    When the service resource accepts an appointment request, the appointment doesn’t start automatically. The service resource manually starts the appointment by clicking **Start appointment**.
- To reload the list of appointments in the Upcoming tab, click ![refresh icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_icon_refresh.jpg) (4).
- To cancel the drop-in appointment when the waitlist participant isn’t available after a service resource is assigned, select **Mark as No Show** (5) from the quick action menu.
    
    When a service resource marks the waitlist participant as no show, Salesforce Scheduler updates the status of the appointment to Canceled.
- When you click Start, End, or Accept and they fail due to custom validation rules on the Service Appointment record, Salesforce Scheduler shows the message returned by that validation. Note only the first validation error in the transaction is shown.

![My Appointments micro calendar console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_accept_drop_in_appointments.jpg)

- **[Considerations for Attending Drop In Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_considerations_attending_drop_in_appointments.htm&release=264.0.0&type=5)**  
    Here are some things to keep in mind when a service resource decides to attend drop-in appointments.

#### See Also

- [Add the My Appointments Micro Calendar Console to the Utility Bar](https://help.salesforce.com/s/articleView?id=platform.ls_add_my_appointments_utility_item.htm&release=264.0.0&type=5 "Make viewing past and upcoming appointments easy for service resources and your users by adding the My Appointments micro calendar console to the Salesforce utility bar. The My Appointments micro calendar console isn’t supported on mobile web browsers.")
- [Enable Resource Appointment Sharing](https://help.salesforce.com/s/articleView?id=platform.ls_enable_resource_appt_sharing_settings.htm&release=264.0.0&type=5 "To enable appointment sharing with service resources, enable the Resource Appointment Sharing setting.")