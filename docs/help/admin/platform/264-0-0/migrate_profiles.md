---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db040d68c70e13336b425efed176b8ee35c48e617cadfc67e0d0a4987217beee
title: Migrate from Profiles to Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/migrate_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.migrate_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebee285a6502c1bb1d6996e92acad3ea7ec86260115a9e95603b0b8c18e0afc6
description: To simplify user management and encourage the principle of least privilege, we recommend that you use permission sets and permission set groups to manage your users’ access, rather than profiles. Before you transition to a permission set and permission set group-led security model, review this guidance on successfully planning and executing this migration.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Migrate from Profiles to Permission Sets

To simplify user management and encourage the principle of least privilege, we recommend that you use permission sets and permission set groups to manage your users’ access, rather than profiles. Before you transition to a permission set and permission set group-led security model, review this guidance on successfully planning and executing this migration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Profiles available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Permission sets available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">User access policies available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38457e134">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38457e134 ">To create or edit profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38457e134 ">Manage Profiles and Permission Sets</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38457e134 ">To create or edit permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38457e134 ">Manage Profiles and Permission Sets</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38457e134 ">To create or edit user access policies:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38457e134 ">Manage User Access Policies</td>

            </tr>
          </tbody>
        </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important Making sure that your users have the right data access and that your access setup is maintainable is a complex task that requires time and attention. For data security and the long-term health of your org, it’s critical to complete this task correctly. Allocate enough time to plan, test, and implement these important updates.

## Plan Permission Updates

Before you migrate your profiles to permission sets, review Salesforce's recommendations for configuring these features. Identify user personas and their tasks and jobs, and then plan your updated permissions and access configuration.

As part of the planning process, create a detailed access requirements and configuration document that can be referenced and maintained after the migration. As a starting point, you can fill out or modify these [planning spreadsheets](https://salesforce.quip.com/2CTNAB4mh2GW).

1. Understand Salesforce’s recommendations for which features to configure in profiles vs. permission sets. Profiles are for default settings, including assigned apps, record types, page layouts, login hours, IP ranges, and password policies. Permission sets are for object, field, and user permissions as well as other access and feature settings. For more information, see [Configure Default Settings in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_using_enhanced_ui.htm&release=264.0.0&type=5 "Configure assigned apps, record types, page layouts, and other default settings in profiles so that assigned users can see the data and apps required to complete their work.") and [Configure Permissions and Access in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm&release=264.0.0&type=5 "Configure object, field, and user permissions as well as other access and feature settings in permission sets.").
2. Identify the user personas in your org that’ll be used to configure your access setup. A persona represents a group of users that have similar job functions and access requirements. Streamline your personas as much as possible for easier maintenance while still allowing for correct access.
3. For each persona, list all the tasks or jobs that the persona performs in Salesforce. It’s likely that some tasks are repeated among personas.
4. Using the list of tasks and jobs, document the required permissions and access for each of your personas. You can document user permissions (app and system) and object permissions separately, or combine them for a comprehensive permissions record. You can use Salesforce Help documentation as a reference for which permissions or access settings are required for each task.
    
    As a method of checking the required permissions, select a current user that’s representative of each persona that can serve as a model for which settings and access to configure. Then, [view the user’s access summary](https://help.salesforce.com/s/articleView?id=platform.users_access_summary.htm&release=264.0.0&type=5 "To make managing permissions and troubleshooting access easier, in the User Access Summary, you can see a consolidated view of a user’s key details and assigned permissions and tabs. You can also manage the user’s assigned permission sets, permission set groups, public groups, and queues.") to see which permissions they’re assigned and which features are granting them. Note which permissions are being granted only via the user’s profile that you can instead grant using permission sets. Also consider whether any permissions are unnecessary for the persona’s job and can be removed following the principle of least privilege.
    
    You can also review the model user’s assigned permission sets for assigned tab settings, record types, and other access settings in case you want to adjust or consolidate them as part of your migration.
5. Plan your permission sets and permission set groups. Create permission sets that include all user, object, and field permissions necessary for a specific job or task. Follow a standard naming convention that details what the permission set gives access to. Use the permission set’s description to document what it does in more detail.
    
    Bundle these permission sets into permission set groups that correspond to your user personas. Follow a standard naming convention and include details on who the permission set group is for in its description. If different personas perform the same tasks or have shared access requirements, you can add permission sets to multiple permission set groups.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If only a few specific users, not all users in a persona, perform a certain task, you can create permission sets to configure access and grant them directly to the required users. You can additionally use session activation or expiration dates to limit access via these permission sets.
    
    For more information, see [Guidelines for Creating Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_sets_best_practices.htm&release=264.0.0&type=5 "Review these recommendations on setting up your permission sets and permission set groups.").
6. Plan your profiles. If possible, assign users the Minimum Access - Salesforce profile or a clone of it if you’re modifying the included default settings for different users. You must use profiles to configure default record types, page layouts, login IP restrictions, and login hour restrictions. Try to create the smallest number of profiles possible for easier maintenance, remembering that they’re intended only for controlling default settings, not permissions.
    
    If you’re creating new custom profiles, note which default settings they contain. If you’ll continue to use existing custom profiles, remove any unnecessary permissions and settings as part of the migration.

## Migrate from Profiles to Permission Sets and Permission Set Groups

After you plan your permissions and access setup, use user access policies to faciliate your migration from profiles to permission sets.

1. Before migrating your user’s access, test all changes in a sandbox that’s been recently refreshed. Complete thorough testing to make sure that all user personas have the correct access to objects, records, and fields and the ability to complete their required tasks. Also test that users weren’t granted too much access by accident.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)
    
    Tip Record how long it takes for you to complete the migration, so that you can negotiate a maintenance period during a time of low activity to make your changes.
2. To save time and clicks, [create user access policies](https://help.salesforce.com/s/articleView?id=platform.perm_user_access_policies.htm&release=264.0.0&type=5 "With user access policies, you define aggregated access for your users in a single operation. Automate your users’ assignments to permission set licenses, permission sets, permission set groups, package licenses, queues, and public groups. You can create policies that grant or remove access whenever users are created or updated, or in a one-time manual migration.") to manage permission assignments. Configure your user access policy to target each persona and assign them all relevant permission sets and permission set groups in one go.
    
    For example, you’re migrating all permissions for your Support Rep profile to a Support Rep permission set group. You create a user access policy that assigns all active users with the Support Rep profile the new permission set group.
    
    ![An example user access policy depicting a migration from profiles to permission set group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/migrate_user_access_policy.png)
3. After permissions are assigned, clean up profiles by assigning users new profiles that contain only default settings. Or, remove all permissions and unnecessary settings from your existing profiles.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)
    
    Tip If enhanced profile list views are enabled for your organization, you can change permissions in up to 200 profiles directly from the list view. For more information, see [Edit Multiple Profiles with Profile List Views](https://help.salesforce.com/s/articleView?id=platform.users_inline_editing.htm&release=264.0.0&type=5 "If enhanced profile list views are enabled for your organization, you can change permissions in up to 200 profiles directly from the list view, without accessing individual profile pages.").
4. Fix additional profile-related settings:
    1. To set field-level security on permission sets instead of profiles, enable **Field-Level Security for Permission Sets during Field Creation** in User Management Settings. For fields that you create going forward, you can configure field permissions on permission sets from the start.
    2. Update [organization-wide email addresses](https://help.salesforce.com/s/articleView?id=sales.emailadmin_manage_orgwide_email_addresses.htm&language=en_US) to be based on permission sets or your new profiles, as needed.

#### See Also

- [Guidelines for Creating Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_sets_best_practices.htm&release=264.0.0&type=5 "Review these recommendations on setting up your permission sets and permission set groups.")
- [_Salesforce Well-Architected_: Secure](https://architect.salesforce.com/well-architected/trusted/secure)