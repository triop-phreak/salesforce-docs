---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74efe34091782b999cdd89a3e5ad2649a9300921f7f696a3cf492bbe68f64dcb
title: Confirm Slot Booking Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/advanced_therapy_management_confirm_slot_booking_request_as_an_internal_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_confirm_slot_booking_request_as_an_internal_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 034f853332df310455c126b9c9c2c2605a3c99dde97cd77a244f41c70f187a0d
description: When you book slots, the booking requests are initially submitted for confirmation. Advanced Therapy Mangement offers a customizable Salesforce Flow to enable internal users, like gene therapy coordinators, to seamlessly confirm appointment booking requests.
products:
  - Life Sciences
release: "264"
---
# Confirm Slot Booking Request

When you book slots, the booking requests are initially submitted for confirmation. Advanced Therapy Mangement offers a customizable Salesforce Flow to enable internal users, like gene therapy coordinators, to seamlessly confirm appointment booking requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d218811e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218811e66 ">To access Multi-Step Scheduling features</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218811e66 ">Manage Multi-Step Scheduling features</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218811e66 ">To include users in Salesforce Scheduler appointments</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218811e66 ">Let a user be included in appointments in Salesforce Scheduler</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218811e66 ">To create, edit and delete Health Cloud data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218811e66 ">Manage Health Cloud </td>

          </tr>
        </tbody>
      </table>

For example, after the QTC coordinator books slots for apheresis, manufacturing and infusion, the request must be confirmed by a gene therapy coordinator. The new and automated Confirm Booking Request Salesforce Flow helps gene therapy coordinators approve the request, and changes the status of the requested appointments to “Scheduled”.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Your admin must configure the quick action button for the automated Confirm Booking Request Flow and add the button to the highlights panel of the care program enrollee record page.

1. From the App Launcher, find and select the record page where the admin added the quick action button.
2. To trigger the Flow, click **Confirm Booking Request** (1) in the highlights panel.
3. To accept the booking request, click **Confirm**.
    
    ![Confirm Booking Request quick action button on the highlights panel. When the bio pharma internal user clicks the button, the statuses of the appointments are updated to “Scheduled”.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_management_user_confirm_booking_request.png)
    
    The statuses of the appointments are updated to “Scheduled” (2), and the booking request is confirmed.

#### See Also

- [_Salesforce Help_: Add a Quick Action Button to Confirm Booking Slots in Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_add_quick_action_button_to_confirm_booking_slots.htm&type=5&language=en_US)