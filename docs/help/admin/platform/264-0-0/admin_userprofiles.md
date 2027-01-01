---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c37ff955eb54370a0d27b2977be4274f1ee8d253a22c0680afe4f7df96e1e3bd
title: Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/admin_userprofiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44b688faa7557b4040d9cb7201d14b25c37c1dada712bfcc809f8e89f783554b
description: Profiles define default settings for users. When you create users, you assign a profile to each one.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Profiles

Profiles define default settings for users. When you create users, you assign a profile to each one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Profiles available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Watch the video to see how you can configure profiles.

Your org includes several standard profiles where you can edit a limited number of settings. With editions that contain custom profiles, you can edit all permissions and settings except the user license. In Contact Manager and Group Edition orgs, you can assign standard profiles to your users, but you can’t view or edit the standard profiles, and you can’t create custom profiles.

Every profile belongs to exactly one user license type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note When possible, assign users the Minimum Access - Salesforce profile, or a clone of it if you’re modifying the included default settings for different users. Then, use permission sets and permission set groups to grant users only the permissions that they require. Apply permission sets to users based on the tasks that they do rather than their job title. Because you can reuse smaller permission set building blocks, you can avoid creating dozens or even hundreds of profiles for each user and job function. For more information, see [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.") in Salesforce Help.

- **[Standard Profiles](https://help.salesforce.com/s/articleView?id=platform.standard_profiles.htm&release=264.0.0&type=5)**  
    Every Salesforce org includes standard profiles that you can assign to users. Edits to standard profiles are limited to certain settings.
- **[Create and Edit Profile List Views](https://help.salesforce.com/s/articleView?id=platform.users_custom_profile_lists.htm&release=264.0.0&type=5)**  
    If enhanced profile list views are enabled for your organization, you can create profile list views to view a set of profiles with the fields that you choose. For example, you can create a list view of all profiles with Modify All Data enabled.
- **[Edit Multiple Profiles with Profile List Views](https://help.salesforce.com/s/articleView?id=platform.users_inline_editing.htm&release=264.0.0&type=5)**  
    If enhanced profile list views are enabled for your organization, you can change permissions in up to 200 profiles directly from the list view, without accessing individual profile pages.
- **[Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&release=264.0.0&type=5)**  
    Create custom profiles using the API, or clone existing profiles and customize them to fit your business’s needs.
- **[View a Profile's Assigned Users](https://help.salesforce.com/s/articleView?id=platform.users_profiles_assigned_users.htm&release=264.0.0&type=5)**  
    View and manage all users assigned to a profile from the profile’s overview page.
- **[Assign a Default Experience to a User Profile](https://help.salesforce.com/s/articleView?id=platform.network_affinity.htm&release=264.0.0&type=5)**  
    Assign a default experience to a user profile to associate that profile with a specific community, portal, or site. Any links in the notification lead back to the default experience—no more news from nowhere.
- **[Configure Default Settings in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_using_enhanced_ui.htm&release=264.0.0&type=5)**  
    Configure assigned apps, record types, page layouts, and other default settings in profiles so that assigned users can see the data and apps required to complete their work.
- **[Search in the Enhanced Profile User Interface](https://help.salesforce.com/s/articleView?id=platform.users_profiles_epui_search.htm&release=264.0.0&type=5)**  
    To locate an object, tab, permission, or setting name on a profile page, type at least three consecutive letters in the Find Settings... box. As you type, suggestions for results that match your search terms appear in a list. Click an item in the list to go to its settings page.