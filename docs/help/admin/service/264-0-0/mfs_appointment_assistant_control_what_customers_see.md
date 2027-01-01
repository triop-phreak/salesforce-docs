---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa396cc2c60b5aa155768df8a513f8f1d0d20c1e26090b414085584d373e5be6
title: Manage What Customers See About Field Service Mobile Workers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_control_what_customers_see.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_control_what_customers_see.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52f2fd6cf73dc68bafd3cc605cbad8def91e0bfd7a4b2a096a4572a0e1617773
description: You can control how much information is shared about your mobile workers and their location.
products:
  - Field Service
release: "264"
---
# Manage What Customers See About Field Service Mobile Workers

You can control how much information is shared about your mobile workers and their location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164920e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164920e78 ">To customize component settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164920e78 ">Create and Set Up Experience Sites AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. To open the settings panel, click anywhere in the Real-Time Location component.
    
    ![Real-Time Location settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_rtl_settings.png)
2. Select what information to show the customers.
    - Show time estimate—Information related to the appointment’s address, the appointment’s start and end times, and the estimated arrival time.
        
        The appointment’s start and end times are taken from the ArrivalWindowStartTime and ArrivalWindowEndTime fields.
        
        The Estimated arrival time is calculated based on the mobile worker’s current location relative to the service appointment's location. The estimated arrival time is available from 12 hours before the appointment and is refreshed every 5 minutes.
    - Show map—A map with the mobile worker’s location and the service appointment location. The map is refreshed every 60 seconds.
    - Show team member’s exact location—When selected, the team member’s exact location is shown. Otherwise, the worker’s location is shown within a 500-meter radius.
    - Show team member’s info—The mobile worker’s first name, the first initial of their last name, and their title.
    - Show team member’s image—The mobile worker’s Chatter picture that’s saved in Salesforce.
    - Show Call button—Give your customers a button for calling the team member directly. The phone number is from the Phone field of the user that’s connected to the service resource. If the phone number isn’t populated, the Call button doesn’t appear.
    - Let customers reschedule appointments and Let customers cancel appointments—Customers can reschedule and cancel appointments even if the mobile worker is on the way to the appointment. See [Let Customers Reschedule and Cancel Appointments in the Real-Time Location Component](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_rtl_cancel_and_reschedule.htm&release=264.0.0&type=5 "Let your customers reschedule and cancel appointments even if the mobile worker is on the way to the appointment.").

If you use all the options, your customer sees something like this.

![Real-Time Location screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_rtl_component_end_user.png)