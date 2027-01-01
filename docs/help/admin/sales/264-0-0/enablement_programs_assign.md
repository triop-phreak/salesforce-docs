---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0896ff10a1bf0a403372274659f90a85c5c2c2418cfc211cfc02e7aa23d1b045
title: Assign Users to Enablement Programs Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_programs_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_programs_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 605331f83627a6176a092d6ac903daea032bcebb2c6fc0890f83221076e0fda3
description: To ensure that users take an Enablement program by a certain date, assign sales territories or users to the program and select a start date. When you assign territory roles to a program, users in those roles are automatically assigned to the program. Assigned users receive an email and in-app notification on the program’s start date.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Assign Users to Enablement Programs Manually

To ensure that users take an Enablement program by a certain date, assign sales territories or users to the program and select a start date. When you assign territory roles to a program, users in those roles are automatically assigned to the program. Assigned users receive an email and in-app notification on the program’s start date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19021e106">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19021e106 ">To assign programs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19021e106 ">
              <p>Design and Deliver Enablement Programs</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Design and Deliver Enablement Lite
                Programs</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, we recommend that you review [Considerations and Limitations for Enrolling Users in Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_assignments_guidelines.htm&release=264.0.0&type=5 "When you assign users to an Enablement program, certain factors can determine how assignments behave, such as permissions, assignment and selection limits, filters, and the user’s time zone. These factors can also affect users who self-enroll in programs.") for tips about filtering users, selecting users efficiently, and selecting a start date.

1. From the App Launcher, find and select **Enablement Programs**.
2. On the Enablement Programs page, open the dropdown menu for the published program that you want to assign users to or navigate to the program’s record detail page.
3. Select **Assign to Program**.
    
    ![Assignment window for a program, showing what admins can assign to a program.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/enablement/images/enablement_programs_assign.png)
4. Select **Territories** or **Users**, and click **Next**.
5. If you select **Territories**:
    1. Select a territory model and click **Next**.
    2. Select territories and child territories that you want to assign to the program and click **Next**.
    3. Select roles within the territories and click **Next**.
    4. Verify the users that will be assigned to the program.
6. If you select **Users**:
    1. Search for and select users that you want to assign to the program.
    2. Click **Next**.
7. Choose the start date that your users can access the program.
8. Click **Assign**.

When you select 50 or fewer users to assign to a program, you’re notified about the assignment completion in the assignment window. Keep the assignment window open until you receive this information. When you select more than 50 users to assign to a program, you’re notified about the assignment completion via email.

#### See Also

- [Considerations and Limitations for Enrolling Users in Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_assignments_guidelines.htm&release=264.0.0&type=5 "When you assign users to an Enablement program, certain factors can determine how assignments behave, such as permissions, assignment and selection limits, filters, and the user’s time zone. These factors can also affect users who self-enroll in programs.")
- [Share Enablement Programs So Users Can Self-Enroll](https://help.salesforce.com/s/articleView?id=sales.enablement_programs_self_enroll.htm&release=264.0.0&type=5 "To make an Enablement program available to users so they can enroll at their own convenience, enable self-enrollment in Program Builder. Then, share a program with specific users, groups, or roles. Users can find programs that are shared with them and start taking the program when they’re ready.")
- [Remove Users from an Enablement Program](https://help.salesforce.com/s/articleView?id=sales.enablement_programs_unassign.htm&release=264.0.0&type=5 "Remove enrolled and assigned users from an Enablement program when it no longer pertains to them or has reached the enrollment limit. You can manually select the users that you want to remove, or filter them by profile, role, and public group.")