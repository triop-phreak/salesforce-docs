---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bab499bb9d9ea666578e56eda979860ad96953055a747e89027c3dfc6ce29386
title: Share Waitlist Data with Authenticated Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_waitlist_management_share_waitlist_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_share_waitlist_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 012fb0b3f957f8c7bee9cad4204a4801d09660836e893001be90371dd6ad482f
description: Create a profile or update an existing profile to assign the permissions that portal users require to access Waitlist Management objects and flows. Waitlist Management is only available for authenticated portal users.
products:
  - Health
release: "264"
---
# Share Waitlist Data with Authenticated Users

Create a profile or update an existing profile to assign the permissions that portal users require to access Waitlist Management objects and flows. Waitlist Management is only available for authenticated portal users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32968e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e66 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e66 ">Manage Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e66 ">To assign permission sets and object access to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e66 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e66 ">To access Health Cloud objects for site users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e66 ">Health Cloud for Experience Cloud Sites</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e66 ">To administer a Health Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e66 ">HealthCloud for Community</td>

          </tr>
        </tbody>
      </table>

Prerequisite: [Give Authenticated Users Access to Self-Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_authenticated.htm&language=en_US). Clone the Customer Community Plus User or Customer Community User profile. Then, assign the standard object permissions and org-wide sharing settings for the self-scheduling portal user.

If you’ve previously set up self-scheduling, update the existing cloned Customer Community Plus User or Customer Community User profile and update the sharing settings for for the self-scheduling portal user.

1. From Setup, in the Quick Find box, find and select **Profiles**.
2. Select or edit the self-scheduling profile you cloned from the Customer Community Plus User or Customer Community User profile.
    - If you edit the profile: Under General User Permissions, select **Run Flows**. Under Standard Object Permissions, grant **Read** and **Edit** access to the Appointment Invitations and Waitlists objects. Save your changes.
    - If you select the profile: From the Profile Overview, select **Object Settings**. Grant **Read** and **Edit** access to the Appointment Invitations and Waitlists objects. Under App Permissions, select **Run Flows**. Save your changes.
3. From Setup, in the Quick Find box, find and select **Sharing Settings**.
4. In Manage Sharing Settings for, select **Appointment Invitations** and create a sharing rule for authenticated users.
5. In the Appointment Invitation Sharing Rules section, click **New**.
6. For Label, enter Appointment Invitation Sharing Settings. Accept the default rule name.
7. Enter these details.
    
     
    | Setting | Value |
    | --- | --- |
    | Rule Type | Based on criteria |
    | Criteria | Active Equals True |
    | Share with | Public Groups - All Customer Portal Users |
    | Access Level | Read/Write |
8. Save and confirm your changes.
9. In Manage Sharing Settings for, select **Waitlists** and create a sharing rule for authenticated users.
10. In the Waitlist Sharing Rules section, click **New**.
11. For Label, enter Waitlist Sharing Settings. Accept the default rule name.
12. Enter these details.
    
     
    | Setting | Value |
    | --- | --- |
    | Rule Type | Based on criteria |
    | Criteria | Active Equals True |
    | Share with | Public Groups - All Customer Portal Users |
    | Access Level | Read/Write |
13. Save and confirm your changes.
14. To allow patients to accept or decline invitations in the self-scheduling portal, assign authenticated users to the profile.
    1. From the patient’s person account record, click **Enable Customer User**.
    2. In Profile, select the profile you created or modified to give access to Waitlist Management.
    3. Make sure the user has an email address.
    4. Select **Generate new password and notify user immediately**.
    5. Save your changes.