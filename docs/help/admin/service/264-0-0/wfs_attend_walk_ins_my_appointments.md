---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8095a3776c8b75a48d6fdc79016b61d3d71dd2d059b11dee46443f56cbe0f5c9
title: Attend to Walk-In Customers Using the My Appointments Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_attend_walk_ins_my_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_attend_walk_ins_my_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2bb2e3d7e99fd17d0fc9f6ff7d8042092bd51fcf7b9906ada9bca1604ce9028
description: Service resources can get notified about and accept walk-in appointments when resources don’t have scheduled appointments or have free time between scheduled appointments.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Attend to Walk-In Customers Using the My Appointments Console

Service resources can get notified about and accept walk-in appointments when resources don’t have scheduled appointments or have free time between scheduled appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17150e62">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17150e62 ">To view and attend walk-in appointments:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17150e62 ">Workforce Scheduling Lobby Greeter</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17150e62 ">To turn on Walk-In Appointments:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17150e62 ">Workforce Scheduling Admin</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17150e62 ">To accept walk-in appointments:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17150e62 ">Workforce Scheduling On-Site Resource</td>

        </tr>
      </tbody>
    </table>

- For service resources to view and attend walk-in appointments:
    - Add the My Appointments micro calendar console to the utility bar.
        
        To make the console easier to use, set the panel width to 550 pixels and the panel height to 500 pixels.
    - Enable the Resource Appointment Sharing setting. The micro calendar console shows the walk-in appointment under the Upcoming tab only after the service resource accepts an appointment request from a waitlist.

In the My Appointments micro calendar console:

- To enable notifications about the walk-in appointments, turn on **Accept walk-in customers**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note The service resource is shown as enrolled in a waitlist only when they turn on Walk-In Appointments.
- To view the latest walk-in appointment request, click the refresh icon.
    
    Salesforce refreshes requests every five minutes.
- To accept an incoming walk-in request, click **Accept**.
    
    After a service resource accepts a walk-in appointment, the appointment is added to the Upcoming tab.
    
    When the service resource accepts an appointment request, the appointment doesn’t start automatically. The service resource manually starts the appointment by clicking **Start appointment**.
- To reload the list of appointments in the Upcoming tab, click the refresh icon.
- To cancel the walk-in appointment when the waitlist participant isn’t available after a service resource is assigned, select **Mark as No Show** from the quick action menu.
    
    When a service resource marks the waitlist participant as no show, Workforce Scheduling updates the status of the appointment to Canceled.
- When you click Start, End, or Accept and they fail due to custom validation rules on the Service Appointment record, Workforce Scheduling shows the message returned by that validation. Note only the first validation error in the transaction is shown.

- **[Considerations for Attending Walk-In Appointments](https://help.salesforce.com/s/articleView?id=service.wfs_attend_walk_ins_considerations.htm&release=264.0.0&type=5)**  
    Here are some things to keep in mind when a service resource decides to attend walk-in appointments.