---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd1ee8e7c0174b02cf8624510a2adfb3132717c318785bbdcf0d292d98088c80
title: System Administration and Set Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_system_administration_and_set_up_25005.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_system_administration_and_set_up_25005.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0daf03c08a448e1a5ae86204bedadcbaee1a75fe0ab96991745e398c84eb0c78
description: Depending on how you use Vlocity, you might need to perform additional tasks after installation, such as user licensing, attribute configuration, security configuration, data migration, and configuration of core features.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# System Administration and Set Up

Depending on how you use Vlocity, you might need to perform additional tasks after installation, such as user licensing, attribute configuration, security configuration, data migration, and configuration of core features.

- **[Assign Vlocity Licenses to Users Automatically](https://help.salesforce.com/s/articleView?id=ind.v_admin_assign_vlocity_licenses_to_users_automatically_25013.htm&release=264.0.0&type=5)**  
    To reduce administrative overhead, configure a flow and a process to automatically assign a Vlocity license to a user based on selected criteria. This approach is recommended when you must license a high number of users on a regular basis.
- **[Add Vlocity Package Licenses to a Group of Users](https://help.salesforce.com/s/articleView?id=ind.v_admin_add_vlocity_package_licenses_to_a_group_of_users_25203.htm&release=264.0.0&type=5)**  
    To add licenses to users, you create a record in the Salesforce UserPackageLicense object. To remove a license from a user, you must delete the UserPackageLicense record for that user.
- **[Allocate Space in the Platform Cache Partitions](https://help.salesforce.com/s/articleView?id=ind.v_admin_allocate_space_in_the_platform_cache_partitions_25254.htm&release=264.0.0&type=5)**  
    If Platform Cache partitions that Vlocity features use, such as VlocityMetadata and VlocityAPIResponse, don't exist, you can create them. Even if they exist, you must allocate space in them to enable caching.
- **[Overview of Profiles and Security for Vlocity](https://help.salesforce.com/s/articleView?id=ind.v_admin_overview_of_profiles_and_security_for_vlocity_26839.htm&release=264.0.0&type=5)**  
    Vlocity includes profiles pre-configured with access to custom objects and features. During installation, you can map these pre-configured profiles to your existing profiles.
- **[When to Use Salesforce Person Accounts with Vlocity Products](https://help.salesforce.com/s/articleView?id=ind.v_admin_when_to_use_salesforce_person_accounts_with_vlocity_28493.htm&release=264.0.0&type=5)**  
    To support business-to-individual consumer processes, Salesforce provides _Person Accounts_, which combines aspects of Account and Contact records into a single object.
- **[Add your Salesforce Instance to the Remote Site Settings List](https://help.salesforce.com/s/articleView?id=ind.v_admin_add_your_salesforce_instance_to_the_remote_site_settings_list_28554.htm&release=264.0.0&type=5)**  
    To generate classes, Vlocity applications use the SFDC Tooling API, a web service that requires a callout. Your organization has a unique Salesforce instance—for example, `na17.salesforce.com` or `na18.salesforce.com`—that you must add to the Remote Site Settings list.
- **[Configure a Sandbox after a Refresh](https://help.salesforce.com/s/articleView?id=ind.v_admin_configure_a_sandbox_after_a_refresh_28582.htm&release=264.0.0&type=5)**  
    When you refresh a sandbox, its metadata is reset to match the org from which it was generated. Data that is normally copied when the post-install scripts run is unavailable.
- **[Enable the Enhanced Lookups Search Setting](https://help.salesforce.com/s/articleView?id=ind.v_admin_enable_the_enhanced_lookups_search_setting_28895.htm&release=264.0.0&type=5)**  
    Enhanced Lookups is a search setting that provides an updated lookup dialog interface that gives users the ability to filter, sort, and page through results as well as customize columns. It also returns more comprehensive search results from Lookup pages.
- **[How to Resolve Known Installation and Upgrade Issues](https://help.salesforce.com/s/articleView?id=ind.v_admin_how_to_resolve_known_installation_and_upgrade_issues_28922.htm&release=264.0.0&type=5)**  
    Use these solutions to resolve known issues that may occur when installing or upgrading Salesforce Vlocity software.
- **[Vlocity Triggers](https://help.salesforce.com/s/articleView?id=ind.v_admin_vlocity_triggers_28627.htm&release=264.0.0&type=5)**  
    A trigger is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Triggers are stored as metadata in Salesforce.
- **[Relationships Between Objects](https://help.salesforce.com/s/articleView?id=ind.v_admin_relationships_between_objects_29470.htm&release=264.0.0&type=5)**  
    You can build a Relationship Graph to visualize important connections between people, organizations, and other Salesforce objects.
- **[Campaign Call List](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_campaign_call_list_33072.htm&release=264.0.0&type=5)**  
    You can replace the default record page for Campaigns with a Vlocity-specific Campaign Call List page. Vlocity provides this page as an alternative Lightning Record Page, which contains a Visualforce Page, Card Templates, and Cards that you can customize as needed.
- **[Overview of State Models, Transitions, Rules, and Actions](https://help.salesforce.com/s/articleView?id=ind.os_overview_of_state_modelstransitionsrulesand_actions_179897.htm&release=264.0.0&type=5)**  
    A State Model lets you track changes to an object record's status over time and to configure rules for when a record transitions from one state to another. Examples are a quote going from acceptance to approval or an insurance claim being opened, assessed, and closed.