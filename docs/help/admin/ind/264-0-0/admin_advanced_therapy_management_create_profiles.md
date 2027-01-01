---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c71de3fe6a5fc8475d0b834585e68035b2a78c3b85dd5ca06b2f177b271c4425
title: Create Profiles for Advanced Therapy Management Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_create_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_create_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 558d7527b254ebbff1d3ba058d0072b3cdc0e6897ce9d6391a6dccc14768c4ee
description: Users with different roles work on different aspects of Advanced Therapy Management. The user who searches for slots with the help of Multi-Step Scheduling creates the booking request. An internal user then reviews and confirms the booking. Based on your organization’s roles and personas, set up profiles for users who book slots and users who confirm the requests.
products:
  - Life Sciences
release: "264"
---
# Create Profiles for Advanced Therapy Management Users

Users with different roles work on different aspects of Advanced Therapy Management. The user who searches for slots with the help of Multi-Step Scheduling creates the booking request. An internal user then reviews and confirms the booking. Based on your organization’s roles and personas, set up profiles for users who book slots and users who confirm the requests.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31593e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31593e66 ">To create profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31593e66 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

In bio pharmaceutical companies that conduct advanced therapies, qualified treatment center (QTC) coordinators manage slot bookings and submit requests for scheduling appointments for care program enrollees. The gene therapy coordinators (GTC) then review and confirm the booking requests so that appointments are booked for the various work procedure steps.

Determine who can see only appointments relevant to their role by updating the visibility of work procedure steps based on user profile. For example, while gene therapy coordinators see all appointments in an appointment chain, qualified treatment center coordinators don’t see the manufacturing appointments.

1. From Setup, in the Quick Find box, enter Profiles, and select **Profiles**.
2. Click **New Profile**.
3. For Existing Profile, select **Standard User**.
4. Add a profile name for the user who creates the booking request. For example, QTC Coordinator.
5. Save your changes.

Repeat the steps to create a second profile. For example, if you have gene therapy coordinators who confirm requests, create a second profile named GTC Coordinator.