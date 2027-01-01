---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54cb97ab2ab5e5791ed106e9e6024cd6148e5b31aef1bbbb3c43bd7f114cfcb1
title: Set Assignment Expiration Details for Users in Permission Sets and Permission Set Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/permissions_assign_expire_how.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.permissions_assign_expire_how.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63038e04c9dc8319244697fa90ce5eeba5b32a522a49482da8c2d4eb57f2a4fe
description: Use the assignment expiration option to determine the effective time period that users receive certain permissions. You can set assignment expiration dates via permission sets and permission set groups. Assigned users receive access to all aggregate permissions until the expiration date.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set Assignment Expiration Details for Users in Permission Sets and Permission Set Groups

Use the assignment expiration option to determine the effective time period that users receive certain permissions. You can set assignment expiration dates via permission sets and permission set groups. Assigned users receive access to all aggregate permissions until the expiration date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52263e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52263e88 ">To assign a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52263e88 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52263e88 ">To enable the feature:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52263e88 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To assign users to permission set groups, create the permission set group with the permission sets and permissions that you want to assign to users before you begin.

1. To activate this feature, enable **Permission Set & Permission Set Group Assignments with Expiration Dates** in User Management Settings.
2. Access the Permission Sets or Permission Set Groups Setup page.
    1. To edit a permission set, from Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. To edit a permission set group, from Setup, in the Quick Find box, enter Permission Set Groups, and then select **Permission Set Groups**.
3. In the list view, click the name of the permission set or permission set group name that you want to update.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If a permission set or permission set group contains any of the following permissions, it can’t have an expiration date associated with it:
    
    - Assign Permission Set
    - Manage Profiles
    - Manage Users
    - Permission Sets
4. Click **Manage Assignments**.
5. On the Current Assignments page, click **Add Assignment**.
6. Optionally, select or create a list view to refine your user list.
7. Select the users that you want to assign, and click **Next**.
    
    Search for a name by typing it in the search bar.
8. Select an assignment expiration option for the users you selected.
    1. If you don’t want the assignments to expire, select **No expiration date**.
    2. To choose an expiration date and time zone, select **Specify the expiration date**.
        
        ![The pane for setting an assignment expiration for a permission set group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/perm_set_select_expiration_option.png)
    3. Click a time frame, such as 30 days, or to enter a custom date, click **Custom Date**.
    4. Select a time zone. Assignments expire at 11:59 PM on the date and in the time zone that you specify.
        
        If you select **My Local Time Zone**, expiration occurs at 11:59 PM in your time zone. For example, if you have a user with an assigned expiration who uses Japan Standard Time. You use Pacific Daylight Time as your time zone. If you select **My Local Time Zone** as the time zone expiration option, the user’s assignment expires at 11:59 PM Pacific Daylight Time.
9. Click **Assign**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example

Suppose you need consultants in the San Francisco office to evaluate language used in sales contracts, but they only need access for the duration of a project. Assign the consultants to a permission set group that contains the permissions that they need. When you assign the consultants to the group, specify that the assignment expires in 30 days (GMT-07:00) Pacific Daylight Time (America/Los Angeles). If you assign the permissions on June 1, the assignments expire on June 30 at 11:59 PM Pacific Time.

When you have permission set groups with user assignments that expire, you can make updates to the permission sets in the group. If you update the permission sets by adding or removing permissions, the assigned users receive or lose permissions after the permission set group recalculation occurs. When the assignment expiration date is reached, assigned users lose access to the permissions in the group.

- **[Permission Assignment Expiration Considerations](https://help.salesforce.com/s/articleView?id=platform.permissions_assign_expire_considerations.htm&release=264.0.0&type=5)**  
    When working with permission assignments that expire, keep these considerations in mind.