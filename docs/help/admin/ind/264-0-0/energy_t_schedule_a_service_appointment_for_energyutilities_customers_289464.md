---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eff9dc602ea18c1784e75339fbe93eeb39fffda61b9c91fabeac575164111c25
title: Schedule a Service Appointment for Energy & Utilities Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_schedule_a_service_appointment_for_energyutilities_customers_289464.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_schedule_a_service_appointment_for_energyutilities_customers_289464.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db9b5a749950d1b830c94372b1b24ef9085ebee1d656ebde94f0d04359e3c0a6
description: Energy & Utilities Contact Center Console integrates with Salesforce Field Service, and provides you tools to schedule service appointments and related work orders for your customers. Service appointments represent field service visits to customers and provide the scheduling and assignment details. Work orders describe the work to be performed.
products:
  - Energy and Utilities
release: "264"
---
# Schedule a Service Appointment for Energy & Utilities Customers

Energy & Utilities Contact Center Console integrates with Salesforce Field Service, and provides you tools to schedule service appointments and related work orders for your customers. Service appointments represent field service visits to customers and provide the scheduling and assignment details. Work orders describe the work to be performed.

Before You Begin

- [Set Up Data in Your Salesforce Field Service Org](https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_data_in_your_salesforce_field_service_org__289216.htm&release=264.0.0&type=5 "To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.")
- [View Entitlements for Energy & Utilities Customers](https://help.salesforce.com/s/articleView?id=ind.energy_t_view_entitlements_for_energyutilities_customers_289430.htm&release=264.0.0&type=5 "Customer Entitlements specify the service level that the customer is entitled to as part of your support management process. Entitlements are based on the organization's service agreement with the customers.") to ensure that the customer is eligible for the field service requests.

The Energy & Utilities Contact Center Console interacts with Field Service to fetch live service appointment data such as time slots, and worker schedules. After you choose the time slot and book an appointment, the information is passed to Field Service to block the time slot.

Here’s the end-to-end process to book an appointment:

![Process workflow that shows how to book a service appointment for Energy and Utilities customers.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/field_service___eu_234____end_to_end_workflow.png)

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer accounts page, select the **Field Service** tab.
3. [View Entitlements for Energy & Utilities Customers](https://help.salesforce.com/s/articleView?id=ind.energy_t_view_entitlements_for_energyutilities_customers_289430.htm&release=264.0.0&type=5 "Customer Entitlements specify the service level that the customer is entitled to as part of your support management process. Entitlements are based on the organization's service agreement with the customers.") to ensure that the customer is eligible for the field service requests.
    
    If the customer doesn’t have field service-specific entitlements, inform the customer about the required service level, and then conclude the interaction. If the customer is eligible, go to the next step.
4. Click **Schedule field service**.
5. Specify these customer details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41307e137">
                  <p style="margin-bottom:0;">Field </p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41307e143">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e137 ">
                  <p style="margin-bottom:0;">Contact Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e143 ">
                  <p style="margin-bottom:0;">Enter the name of the contact for the account. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e137 ">
                  <p style="margin-bottom:0;">Service Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e143 ">
                  <p style="margin-bottom:0;">Select the service type for which request is raised. This list
                    is populated based on the service points associated with the
                    customer account. For example, if an account has a gas service
                    point, the Service Type dropdown contains Gas. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e137 ">
                  <p style="margin-bottom:0;">Work Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e143 ">
                  <p style="margin-bottom:0;">Select the type of work to be performed by the field service
                    agent. This list includes the work types that you configured in Field Service.
                    To learn more about work types, see <a href="https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_data_in_your_salesforce_field_service_org__289216.htm&amp;release=264.0.0&amp;type=5" title="To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.">Configure Work Types and Skills for Energy &amp; Utilities</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e137 ">
                  <p style="margin-bottom:0;">Service Location </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e143 ">
                  <p style="margin-bottom:0;">Enter the location address linked with the account where the
                    service is required. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e137 ">
                  <p style="margin-bottom:0;">Territory</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e143 ">
                  <p style="margin-bottom:0;">Select the service territory associated with the service
                    location. This list includes the service territories that you
                    configured in Field Service. To learn more about service territories, see
                    <a href="https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_data_in_your_salesforce_field_service_org__289216.htm&amp;release=264.0.0&amp;type=5" title="To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.">Set Up Service Territories and Operating Hours for Energy &amp; Utilities</a>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e137 ">
                  <p style="margin-bottom:0;">Service Description </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41307e143 ">
                  <p style="margin-bottom:0;">Provide details about the service required. </p>
                </td>

              </tr>
            </tbody>
          </table>
6. Click **Next**.
7. Choose the time slot for the field service agent visit based on customer preference.
    
    The open time slots are shown for a week. Click **<** or **\>** to view free time slots for a different week.
8. Click **Next** and review the details provided with the customer.
9. Click **Previous** to make any changes.
10. Click **Book Appointment**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note
    
    You can click **Cancel** anytime during the Schedule Appointment process to cancel the booking.
11. Click **Finish** to schedule the appointment.

The new appointment appears under the **Field Service** tab.