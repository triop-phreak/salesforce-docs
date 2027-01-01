---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e14f86642e646cce9a366fed6f52bdd466ef4942cfce724015cd51d185a7649
title: Create a Community User for Testing Self-Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_self_scheduling_test_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_test_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdb582ee296e6d8e3687b1afb18ce21687298b29cf6d5a2a97cf93a5e5ba504b
description: To test self-scheduling on your Experience Cloud site, set up a user that includes the same permissions assigned to self-scheduling users, and then log in as this test user to your site.
products:
  - Health
release: "264"
---
# Create a Community User for Testing Self-Scheduling

To test self-scheduling on your Experience Cloud site, set up a user that includes the same permissions assigned to self-scheduling users, and then log in as this test user to your site.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155417e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155417e66 ">To create or edit Customer Community Plus users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155417e66 ">Manage Customer Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155417e66 ">To log in as a customer user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155417e66 ">
              <p>Manage Customer Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on Accounts</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From a patient’s record page, click the actions dropdown, and then select **Enable Customer User**.
    
    This option opens a new user record in your Salesforce org with some details prepopulated from the contact record.
2. Edit the user record for this external user and assign the Customer Community license or Customer Community Plus license and the cloned Customer Community Plus profile.
3. Click **Save**.
4. Click **Permission Set Assignments** and then click **Edit Assignments**. Add the Health Cloud Foundation Guest User and custom Omnistudio permission sets.
5. From the person account record for the community user you created for testing, log in to your Experience Cloud site. Schedule an appointment and confirm the self-scheduling flows work as expected.

#### See Also

- [Give Guest Users Access to Omnistudio Objects for Self-Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_guest_omnistudio.htm&release=264.0.0&type=5 "Create a custom permission set that gives guest users read-only access to Omnistudio objects. Assign the permission set to guest users and create sharing rules for guest users.")
- [Create and Assign a Permission Set for Self-Scheduling Guest Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_guest_user_permset.htm&release=264.0.0&type=5 "Give guest users additional system and object permissions required for scheduling appointments with Intelligent Appointment Management.")