---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1e6329411fc28297fd54ca64284b8fe32448aa5e61b56f941ef0be982a1d78b
title: Customize the Life Sciences Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_configure_customer_engagement_mobile_app_admin_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_configure_customer_engagement_mobile_app_admin_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7307cc421e4f9a50fa0326e5e6346c5145106906ea0cadb54691358addd2c8dd
description: Help your field teams manage their daily tasks efficiently using the Life Sciences Cloud Mobile app. Configure object metadata cache settings, application settings, profile-based configurations, and UI customizations to control data access, feature behavior, and the overall mobile app experience for your organization.
products:
  - Life Sciences
release: "264"
---
# Customize the Life Sciences Cloud Mobile App

Help your field teams manage their daily tasks efficiently using the Life Sciences Cloud Mobile app. Configure object metadata cache settings, application settings, profile-based configurations, and UI customizations to control data access, feature behavior, and the overall mobile app experience for your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Because Life Sciences Cloud is built on the core Salesforce platform, you can configure much of the mobile app experience using familiar Salesforce features, such as data access controls, Lightning record pages, and page layouts. Use the Life Sciences Cloud Admin Console to apply mobile-specific settings and sync your changes so they are available to users in the mobile app.

- **[Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5)**  
    The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.
- **[Assign Profiles to Object Metadata Cache Configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_assign_profiles_permission_sets_to_configurations.htm&release=264.0.0&type=5)**  
    Assign profiles to a new object metadata cache configuration to make the configuration available to users with that specific profiles.
- **[Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5)**  
    Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.
- **[Configure Application Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_configure_application_settings.htm&release=264.0.0&type=5)**  
    Configure essential Life Sciences Cloud mobile app settings, including default browser behavior, security controls such as password type, and user access to supported features. By using these settings, you can also control notifications, search capabilities, and the overall UI to customize the app to your needs.
- **[Set Up Profile-Based App Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_profile_based_settings.htm&release=264.0.0&type=5)**  
    Use profile-based application settings to configure parameters to customize Life Sciences Cloud Mobile app settings for specific profiles.
- **[Configure UI Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_configure_ui_settings.htm&release=264.0.0&type=5)**  
    Configure custom UI components for the Life Sciences Cloud Mobile app. Create and manage records that define how tabs and static resources are shown in the Life Sciences Cloud Mobile app.
- **[Manage Translations for the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_manage_translations.htm&release=264.0.0&type=5)**  
    The Life Sciences Cloud Mobile app uses native Salesforce translation functionality. If multiple languages are enabled in your Salesforce org, configure translations so that your global users can access the app in their preferred language. Configure translations in Translation Workbench, then generate a translation file for mobile users to download to their devices.

#### See Also

- [Set Up Consent Management](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_setup.htm&release=264.0.0&type=5 "Configure how field users capture consent from healthcare professionals (HCPs) for each subscription and its channels. Choose which consent statuses are available, set proof requirements for the desktop site and the mobile app, and filter which subscriptions, disclaimers, and terms appear on the Consent page.")
- [Set Up App Alerts for Mobile](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_configure_object_schema_mobile.htm&release=264.0.0&type=5 "Configure the mobile experience so that app alerts appear correctly in the Life Sciences Cloud Mobile app. Set up the required mobile metadata, components, and configurations so users can receive and interact with timely alerts on their mobile devices.")