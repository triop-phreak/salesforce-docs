---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15e0ec25e27afa2bdc5cf6bd66f27f0ac5dfac0405060c3a8fc5eb6e7dc6a650
title: Schedule Vehicle Service Appointments as a Dealer User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_configure_schedulerschedule_vehicle_service_appintments_as_a_dealer_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_configure_schedulerschedule_vehicle_service_appintments_as_a_dealer_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9b182049f2c40ce5c7948f96ded755e586856ea70af66f1b03765ab369baab0
description: As a service executive at a dealership, you can schedule vehicle service appointments on behalf of customers. When customers contact service providers at a dealership, the users at the dealership can quickly book an appointment based on the customers’ preferences. Use an OmniScript-based guided flow to schedule a service appointment directly from a vehicle record page. The flow automatically detects the dealership location and allows you to select the type of service, the technician who assists with the appointment, and the customer’s preferred time slot.
products:
  - Automotive
release: "264"
---
# Schedule Vehicle Service Appointments as a Dealer User

As a service executive at a dealership, you can schedule vehicle service appointments on behalf of customers. When customers contact service providers at a dealership, the users at the dealership can quickly book an appointment based on the customers’ preferences. Use an OmniScript-based guided flow to schedule a service appointment directly from a vehicle record page. The flow automatically detects the dealership location and allows you to select the type of service, the technician who assists with the appointment, and the customer’s preferred time slot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113076e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113076e63 ">To schedule a vehicle service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113076e63 ">Create access on Service Appointment</td>

          </tr>
        </tbody>
      </table>

Make sure the business profile record associated with the dealer’s account is linked to a service territory. Also, make sure all required work type group records of category Vehicle Service are linked to that service territory.

1. From the App Launcher, search for and select **Vehicles**.
2. Open a record from the list view.
3. Click ![Quick Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_dropdown.png) and click **Schedule Service Appointment**.
4. Select the type of service that a customer wants.
    
    All active work type groups of category Vehicle Service are displayed.
5. Click **Next**.
6. Select a technician who performs the service.
    
    All technician-type service resources whose skills match the specific work type for the dealer’s service territory are displayed.
7. Click **Next**.
8. Select a date and time when the vehicle service appointment is scheduled.
    
    The time slots displayed are based on the service representative’s availability.
9. Click **Next**.
10. Review the appointment details and enter notes if necessary.
11. To complete the booking, click **Confirm**.
    
    If the appointment is scheduled, you see a confirmation message on the next screen.

You can view the list of scheduled, ongoing, and completed service appointments on the Related tab of the vehicle record.