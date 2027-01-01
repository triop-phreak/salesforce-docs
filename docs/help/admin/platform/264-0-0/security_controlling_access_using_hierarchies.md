---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67768eaf7bb4cfb732623d9442858f0877fd63ad15ab2daa9e615716147e54ac
title: Controlling Access Using the Role Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_controlling_access_using_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_controlling_access_using_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81ea6a02a2c6f220e96a5dc22db996a9ed1f7b583da5dcf78334683311679478
description: Determine whether users have access to records they don’t own, including records to which they don’t have sharing access, but someone below them in the hierarchy does.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Controlling Access Using the Role Hierarchy

Determine whether users have access to records they don’t own, including records to which they don’t have sharing access, but someone below them in the hierarchy does.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
              <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions
            </p>
            <p style="margin-bottom:0;">Territories aren’t
              available in <strong>Database.com</strong></p>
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56842e84">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56842e84 ">To set default sharing access and change the <samp class="parmname">Grant Access Using
              Hierarchies</samp> option:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56842e84 ">Manage Sharing</td>

        </tr>
      </tbody>
    </table>

Watch how you can use the role hierarchy to extend access to records.

The role hierarchy opens up access vertically so that users assigned to roles higher in the hierarchy have access to records owned by or shared with their subordinates. For example, you set up the role hierarchy so that the Sales Manager role is above the Sales Rep role. Users assigned to the Sales Manager role have automatic access to all records that Sales Reps own or have access to through sharing rules, manual sharing, or other features.

![Role hierarchy diagram.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/role_hierarchy.png)

The role hierarchy simplifies collaboration by providing managers with visibility in to their reports' data. There's no need for you to use sharing rules or other features to extend this access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Regardless of your organization's sharing settings, users can gain access to records they don’t own through other means such as user permissions like “View All Data,” sharing rules, or manual sharing of individual records.

The role hierarchy doesn't need to match your company's hierarchical structure. For easier maintenance and better performance, consolidate different titles into single roles when their access is the same. When setting up the role hierarchy, think of each role as representing a level of data that a group of users needs. You can also reference the role in sharing rules, manual sharing, and public groups to extend record access in other ways.

For custom objects only, you can disable access through the role hierarchy. To control sharing access using hierarchies for any custom object, from Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**. Next, click **Edit** in the Organization Wide Defaults section and enable or disable **Grant Access Using Hierarchies**. This setting can't be modified for standard objects and is enabled for most standard objects, but not all of them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Record access granted to users via sharing sets isn’t extended to their superiors in the role hierarchy.

- **[Assign Users to Roles](https://help.salesforce.com/s/articleView?id=platform.assigning_users_to_roles.htm&release=264.0.0&type=5)**  
    Assign users to a role in the role hierarchy.
- **[Guidelines for Success with Roles](https://help.salesforce.com/s/articleView?id=platform.setup_roles_guidelines.htm&release=264.0.0&type=5)**  
    Understand key rule behaviors, and apply best practices for success with roles.
- **[Role Fields](https://help.salesforce.com/s/articleView?id=platform.user_role_fields.htm&release=264.0.0&type=5)**  
    The fields that comprise a role entry have specific purposes. Refer to this table for descriptions of each field and how it functions in a role.
- **[Role and Territory Sharing Groups](https://help.salesforce.com/s/articleView?id=platform.users_role_terr_sharing_groups.htm&release=264.0.0&type=5)**  
    Salesforce creates sharing groups for each role and territory in your Salesforce org.
- **[See Your Managers in the Role Hierarchy](https://help.salesforce.com/s/articleView?id=platform.managers_in_the_role_hierarchy.htm&release=264.0.0&type=5)**  
    The Managers in the Role Hierarchy related list shows all of the users above you in the hierarchy. These users have the same access to your data as you do—they have access to all data you own or that has been shared with you.
- **[Manage Roles in the Enhanced Role List View](https://help.salesforce.com/s/articleView?id=platform.enhanced_role_list_view.htm&release=264.0.0&type=5)**  
    View, sort and filter user roles, and edit multiple records inline with the Enhanced Role List View.