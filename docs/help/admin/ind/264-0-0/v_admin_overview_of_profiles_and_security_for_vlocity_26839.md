---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a4af7fa099361557bb46aea608e6337cb350f6883095123364d34c98dc66abc
title: Overview of Profiles and Security for Vlocity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_overview_of_profiles_and_security_for_vlocity_26839.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_overview_of_profiles_and_security_for_vlocity_26839.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 930cb950a59b4598c5a8f9da92c8340402ee741a6ba2c6a9858f6d53291fa812
description: Vlocity includes profiles pre-configured with access to custom objects and features. During installation, you can map these pre-configured profiles to your existing profiles.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Overview of Profiles and Security for Vlocity

Vlocity includes profiles pre-configured with access to custom objects and features. During installation, you can map these pre-configured profiles to your existing profiles.

If you create a new profile to use with Vlocity or want to map Vlocity features onto an existing profile, and you did not map the provided base profiles during installation, you can give profiles access to Vlocity features. You can also apply Vlocity page layouts to each profile.

There are several security layers in Salesforce:

- User profiles control which objects the user can see and what the user can do with records they own (create, read, edit, or delete).
- Organization-wide defaults, also known as sharing settings, control what a user can see and do for records they do not own. You can adjust organization-wide defaults for Vlocity. For more information, see Adjust Sharing Settings.
- Permission sets are collections of settings and permissions that give users access to various tools and functions. The settings and permissions in permission sets are also found in profiles, but permission sets extend users’ functional access without changing their profiles.

For more information, see the following topics in the Salesforce Help:

- [Protect Your Salesforce Organization](https://help.salesforce.com/s/articleView?id=xcloud.security_overview.htm&type=5&language=en_US)
- [Who Sees What — Overview Video](http://salesforce.vidyard.com/watch/kxk6banlwjp27uyfo8vnug)
- [Salesforce Data Security Model — Explained Visually](https://developer.salesforce.com/blogs/developer-relations/2017/04/salesforce-data-security-model-explained-visually)
- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US)
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)
- [Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US)
- [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US)
- [Sharing Sets](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&type=5&language=en_US)

- **[Select the User Interface for Profiles](https://help.salesforce.com/s/articleView?id=ind.v_admin_select_the_user_interface_for_profiles_26878.htm&release=264.0.0&type=5)**  
    Salesforce provides two different user interfaces for creating and editing profiles: the Original Profile Interface and the Enhanced Profile User Interface. Which interface is more efficient for editing Vlocity profiles depends on which settings you're editing. The topics that describe how to edit these settings tell you which interface to use.
- **[View Profiles](https://help.salesforce.com/s/articleView?id=ind.v_admin_view_profiles_26898.htm&release=264.0.0&type=5)**  
    You can view a user profile in either profile interface.
- **[Grant Access to Vlocity Record Types](https://help.salesforce.com/s/articleView?id=ind.v_admin_grant_access_to_vlocity_record_types_26913.htm&release=264.0.0&type=5)**  
    For users to view or create accounts, contacts, contracts, assessment questions, benefit case party relationships, households, operating hours and exceptions, and calculation procedures, they must have access to Vlocity record types.
- **[Display Vlocity End-User Tabs by Default](https://help.salesforce.com/s/articleView?id=ind.v_admin_display_vlocity_end_user_tabs_by_default_26994.htm&release=264.0.0&type=5)**  
    ​Salesforce Industries Communications, Media, and Energy is preconfigured to display Vlocity tabs meant for end users and hide tabs meant for admins. ​Salesforce Industries Communications, Media, and Energy default tab settings will not overwrite any default tab settings you set in profiles.
- **[Grant Custom Object Permissions](https://help.salesforce.com/s/articleView?id=ind.v_admin_grant_custom_object_permissions_27050.htm&release=264.0.0&type=5)**  
    For all Vlocity verticals, you must configure user access to Vlocity custom objects.
- **[Custom Object Permissions](https://help.salesforce.com/s/articleView?id=ind.v_admin_custom_object_permissions_27079.htm&release=264.0.0&type=5)**  
    Here is a list of Vlocity custom objects to which you might need to grant user access.
- **[Grant Access to Vlocity Reports and Dashboards](https://help.salesforce.com/s/articleView?id=ind.v_admin_grant_access_to_vlocity_reports_and_dashboards_27588.htm&release=264.0.0&type=5)**  
    Vlocity includes preconfigured reports and dashboards. You can grant users access to these items.
- **[Enable Apex Class and Visualforce Page Access](https://help.salesforce.com/s/articleView?id=ind.v_admin_enable_apex_class_and_visualforce_page_access_27622.htm&release=264.0.0&type=5)**  
    Apex classes are part of the underlying code for ​Salesforce Industries Communications, Media, and Energy. Apex classes also control Visualforce pages, which are used throughout ​Salesforce Industries Communications, Media, and Energy. Apex classes and Visualforce pages are critical to ​Salesforce Industries Communications, Media, and Energy and must be enabled for all profiles.
- **[Adjust Sharing Settings](https://help.salesforce.com/s/articleView?id=ind.v_admin_adjust_sharing_settings_27675.htm&release=264.0.0&type=5)**  
    Sharing settings for almost all objects can be configured for your organization's needs. After configuring organization-wide defaults, you can grant people access to records they do not own through role hierarchies and other sharing rules.
- **[Guest User Enhancements Overview](https://help.salesforce.com/s/articleView?id=ind.v_admin_guest_user_enhancements_overview_27751.htm&release=264.0.0&type=5)**  
    Improve data security for orgs that leverage guest users in Communities or Sites.