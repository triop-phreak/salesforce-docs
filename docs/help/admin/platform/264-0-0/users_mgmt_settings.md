---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd186bfef8ee19d869c036a293e20ac53054dab24015e587a2d872fa472c4565
title: User Management Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_mgmt_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_mgmt_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 900bc2eb23834e588854f399372356fd7d2f93f3095c7a3dfc1f5aaab9e3252a
description: Manage org-wide user settings to improve user experience and increase org security.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# User Management Settings

Manage org-wide user settings to improve user experience and increase org security.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Profiles available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Enable User Self-Deactivation](https://help.salesforce.com/s/articleView?id=platform.users_deactivate_external_option.htm&release=264.0.0&type=5)**  
    Let external Experience Cloud site and Chatter users deactivate their own accounts. The results are identical to an administrator-initiated deactivation.
- **[Let Users Scramble Their User Data](https://help.salesforce.com/s/articleView?id=platform.users_scramble_user_setting.htm&release=264.0.0&type=5)**  
    When users no longer want their personal data recognized in Salesforce, you can permanently scramble the data with the `System.UserManagement.obfuscateUser` Apex method. However, when you invoke the method for a user, the data becomes anonymous, and you can never recover it. As an extra precaution, you can’t use the method until you enable **Scramble Specific Users’ Data** for your org.
- **[Enable Contactless Users](https://help.salesforce.com/s/articleView?id=platform.users_contactless_users_enable_users.htm&release=264.0.0&type=5)**  
    Enable the contactless user feature for your org to reduce the overhead of managing customers and partners by creating users without contact information. Without contacts, you don’t have to worry about keeping user and contact records in sync. For example, if you maintain a user directory for identity purposes, no contact information is required.
- **[Enable Enhanced Permission Set List Views](https://help.salesforce.com/s/articleView?id=platform.enable_enhanced_permission_set_list_view.htm&release=264.0.0&type=5)**  
    You can more easily manage permission sets with Enhanced Permission Set List Views.
- **[Enable Enhanced Profile List Views](https://help.salesforce.com/s/articleView?id=platform.users_profiles_enable_enhanced_profile_list_views.htm&release=264.0.0&type=5)**  
    Enhanced lists give you the ability to quickly view, customize, and edit list data to speed up your daily productivity.
- **[Enable Enhanced Public Group Assignment](https://help.salesforce.com/s/articleView?id=platform.enable_enhanced_public_group_assignment.htm&release=264.0.0&type=5)**  
    With the Enhanced Public Group Assignment, you can assign and remove members such as users, other groups, roles, and portal roles.
- **[Enable Enhanced Role List Views](https://help.salesforce.com/s/articleView?id=platform.enable_enhanced_role_list_view.htm&release=264.0.0&type=5)**  
    The Enhanced Role List View is designed to manage role-based access control.
- **[Enable Enhanced Permission Set Component Views](https://help.salesforce.com/s/articleView?id=platform.users_perm_set_component.htm&release=264.0.0&type=5)**  
    When you have large numbers of Apex class assignments for permission sets, enable a paginated result set, standard filtering, and sorting to work more efficiently.
- **[Enable the Enhanced Profile User Interface](https://help.salesforce.com/s/articleView?id=platform.users_profiles_about_enhanced_ui.htm&release=264.0.0&type=5)**  
    The enhanced profile user interface provides a streamlined experience for managing profiles. You can easily navigate, search, and modify settings for a profile. Your Salesforce org can use one profile user interface at a time.
- **[Enable Enhanced User List Views](https://help.salesforce.com/s/articleView?id=platform.enable_enhanced_user_list_view.htm&release=264.0.0&type=5)**  
    The Enhanced User List View is designed to optimize data interaction and management.
- **[Limit Profile Details to Required Users](https://help.salesforce.com/s/articleView?id=platform.users_profiles_filtering.htm&release=264.0.0&type=5)**  
    Keep Salesforce as secure as possible. Limit users from viewing any profile names other than their own.
- **[Restrict Permissions Cloning in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_restricted_profile_cloning.htm&release=264.0.0&type=5)**  
    Use the Restricted Profile Cloning option to ensure that only permissions accessible to your org are enabled when you clone profiles. If you don't enable this setting, all permissions currently enabled in the source profile are also enabled for the cloned profile, even if your org can't currently access them.
- **[Enable the Email Domain Allowlist](https://help.salesforce.com/s/articleView?id=platform.users_enable_email_domain_allowlist.htm&release=264.0.0&type=5)**  
    Enable the Email Domain Allowlist Setup page, where you can restrict the email domains allowed in a user’s Email field.
- **[Enable Field-Level Security for Permission Sets during Field Creation](https://help.salesforce.com/s/articleView?id=platform.users_set_fls_permsets.htm&release=264.0.0&type=5)**  
    Set field-level security for a field on permission sets instead of profiles.
- **[Enable User Access Policies](https://help.salesforce.com/s/articleView?id=platform.users_enable_access_policy.htm&release=264.0.0&type=5)**  
    User access policies allow you to automate and migrate your users’ assignments to access mechanisms, including managed package licenses, permission sets, and permission set licenses.
- **[Enable User Field History Tracking](https://help.salesforce.com/s/articleView?id=platform.enable_user_field_history_tracking.htm&release=264.0.0&type=5)**  
    You can more easily manage and audit your user's data with User Field History Tracking.