---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c87b62912d0e15aea0d07e2b521e5be59fe9a6ea9de329ee828ca385d83cbbd2
title: Add a Quick Action Button to Confirm Booking Slots in Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_add_quick_action_button_to_confirm_booking_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_add_quick_action_button_to_confirm_booking_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a86c4dec66b6179b02cfcb404c7df1d2c484e346307f704efadecda7eff26f5
description: To confirm booking requests, configure a quick action button on the highlights panel of a record page. You can configure the quick action button on the record pages of the Account, Case, Opportunity, and Care Program Enrollee objects.
products:
  - Life Sciences
release: "264"
---
# Add a Quick Action Button to Confirm Booking Slots in Advanced Therapy Management

To confirm booking requests, configure a quick action button on the highlights panel of a record page. You can configure the quick action button on the record pages of the Account, Case, Opportunity, and Care Program Enrollee objects.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105919e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105919e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105919e66 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
        </tbody>
      </table>

When users submit a request for booking appointment slots, the appointments are submitted for approval. Our automated and customizable Confirm Booking Request Salesforce Flow enables internal users like gene therapy coordinators to approve the request. To help gene therapy coordinators quickly access the flow, add the quick action button on the record page of a Care Program Enrollee object.

1. From the object management settings for Care Program Enrollee, click **Buttons, Links, and Actions**.
2. Click **New Action**, and enter these values:
    1. For Action Type, select **Flow**.
    2. For Flow, select **Confirm Booking Request**.
    3. For Standard Label Type, select **None**.
    4. For Label, enter Confirm Booking Request.
    5. The Name field is auto-populated based on the Label field. Leave it as is.
        
        ![A new quick action for the Confirm Booking Request Salesforce Flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/admin_advanced_therapy_management_create_quick_action_for_flow.png)
3. Save your work.
4. Add the new action button to the Care Program Enrollee page layout.
    
    1. From the object management settings for Care Program Enrollees, select **Page Layouts**.
    2. Select **Care Program Enrollee Layout**.
    3. If the buttons in the Salesforce Mobile and Lightning Experience Actions section aren’t visible, click **override the predefined actions**.
    4. Drag the Confirm Booking Request action from Mobile and Lightning Actions (1) to the Salesforce Mobile and Lightning Experience Actions section (2).
    
    ![The Confirm Booking Request quick action button added to the highlights panel of a record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/admin_advanced_therapy_management_add_button_to_highlightd_panel.png)
5. Save your changes.

#### See Also

- [_Salesforce Help_: Confirm Slot Booking Request](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_confirm_slot_booking_request_as_an_internal_user.htm&type=5&language=en_US)