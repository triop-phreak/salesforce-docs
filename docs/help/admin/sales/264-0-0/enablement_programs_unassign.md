---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c6a80760cfa11283155c47309d6671ae90a5078d4eae0b1a98d396d2193cb31
title: Remove Users from an Enablement Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_programs_unassign.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_programs_unassign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77be8aa10ffc7466c98674e0cc7925ab76139b30293c50484b142aec16bdad80
description: Remove enrolled and assigned users from an Enablement program when it no longer pertains to them or has reached the enrollment limit. You can manually select the users that you want to remove, or filter them by profile, role, and public group.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Remove Users from an Enablement Program

Remove enrolled and assigned users from an Enablement program when it no longer pertains to them or has reached the enrollment limit. You can manually select the users that you want to remove, or filter them by profile, role, and public group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9582e109">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9582e109 ">To remove a user from a program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9582e109 ">
              <p>Design and Deliver Enablement Programs</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Design and Deliver Enablement
                Lite Programs</p>
            </td>

          </tr>
        </tbody>
      </table>

After a user completes a program, they remain enrolled in the program unless you remove them. The enrollment counts toward the maximum number of users enrolled in the program, including both assigned users and users who have self-enrolled.

When you remove a user from a program they were previously enrolled in, analytics data is no longer available for that user on that program. If you reassign the same user to that same program later, or the same user re-enrolls in the same program, some analytics data isn't retained.

1. From the App Launcher, find and select **Enablement Programs**.
2. On the Enablement Programs page, click the dropdown menu next to the program that you want to remove users from or navigate to the program’s record detail page.
3. Select **Remove Users**.
4. Search for and select the users to remove, or apply a filter and select the matching users.
5. click **Remove**.

When you remove 5 or fewer users from a program, a confirmation appears in the removal window. When you remove more than 5 users, you receive an email notification.

#### See Also

- [Editing Published Enablement Programs That Users Are Taking](https://help.salesforce.com/s/articleView?id=sales.enablement_programs_published_edit.htm&release=264.0.0&type=5 "You can modify some details of a published program even after users start taking it. For some simple changes to names, titles, and descriptions, you can edit and save the program without disrupting the user experience or the integrity of your analytics. Other changes require you to remove users and unpublish programs, which can be disruptive.")