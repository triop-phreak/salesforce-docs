---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87a9834c2f6a00d3514113d327b47cdc92e3fcd4731ddfea431c07b522f215e3
title: Schedule Vehicle Service Appointments as an Internal User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_configure_schedulerschedule_vehicle_service_appintments_as_an_internal_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_configure_schedulerschedule_vehicle_service_appintments_as_an_internal_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bb721cf0d8fe06b82fa1590274d9919b7f3947bfdadc0def783293f48996caf
description: As a service agent or a service manager at an original equipment manufacturer company, you can schedule vehicle service appointments on behalf of customers. Providing the right service at the right time increases customer satisfaction scores and improves a customer’s post-sales experience. You can use an OmniScript-based guided flow to schedule a service appointment directly from a vehicle record page. Select the service center, the type of service, the technician who assists with the appointment, and the customer’s preferred time slot.
products:
  - Automotive
release: "264"
---
# Schedule Vehicle Service Appointments as an Internal User

As a service agent or a service manager at an original equipment manufacturer company, you can schedule vehicle service appointments on behalf of customers. Providing the right service at the right time increases customer satisfaction scores and improves a customer’s post-sales experience. You can use an OmniScript-based guided flow to schedule a service appointment directly from a vehicle record page. Select the service center, the type of service, the technician who assists with the appointment, and the customer’s preferred time slot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78124e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78124e63 ">To schedule a vehicle service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78124e63 ">Create access on Service Appointment</td>

          </tr>
        </tbody>
      </table>

Make sure the business profile records are linked to active service territory records for all the dealer accounts that provide vehicle repair and maintenance services. Also, make sure all the required work type group records of category Vehicle Service are linked to that service territory.

1. From the App Launcher, search for and select **Vehicles**.
2. Open a record from the list view.
3. Click ![Quick Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_dropdown.png) and click **Schedule Service Appointment**.
4. Select the type of service that a customer wants.
    
    All active work type groups of category Vehicle Service are displayed.
5. Click **Next**.
6. Search for a service center location by typing in the dealer’s name or the city related to the service territory.
    
    The Name and City fields on a service territory record are used by the flow to find relevant records.
7. Select a dealer location.
8. Click **Next**.
9. Select a technician who performs the service.
    
    All service resources whose skills match the specific work type for the dealer’s service territory are displayed.
10. Click **Next**.
11. Select a date and time when the vehicle service appointment is scheduled.
    
    The time slots displayed are based on the service representative’s availability.
12. Click **Next**.
13. Review the appointment details and enter notes if necessary.
14. To complete the booking, click **Confirm**.
    
    If the appointment is scheduled, you see a confirmation message on the next screen.

Go to the Vehicle Service Appointments related list on a Vehicle record or the Service Appointments page to view the list of scheduled appointments.