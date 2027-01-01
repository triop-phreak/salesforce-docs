---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d5eea61bf78e03e936a6dbcf5fb113f61710f19b1ee738d9d1adb853ca19da3
title: Global Preferences for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_global_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_global_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9ea2fc82278123d4c55db21d2620f7dbdf249aa194c7c21296fbd53101edafe
description: Configure global preferences for the entire organization, and sometimes, override those preferences at the site level. Global preferences include setting the time zone, locale, and sequence numbers for a site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Global Preferences for B2C Commerce

Configure global preferences for the entire organization, and sometimes, override those preferences at the site level. Global preferences include setting the time zone, locale, and sequence numbers for a site.

## How B2C Commerce Global Preferences Work

Global preferences in B2C Commerce apply to the entire organization, not to a single site. They cover settings such as organization locales, the instance time zone, retention settings, sequence numbers, OAuth2 providers, feature switches, and Business Manager security. Some settings also have a site-level counterpart. For example, you can set a time zone for the instance and a separate time zone for each site, and you can enforce HTTPS globally or per site.

## Where to Find B2C Commerce Global Preferences

In Business Manager, open the App Launcher, and then select Administration > Global Preferences. Select a preference, such as Instance Time Zone, Retention Settings, or Feature Switches. Some organization-wide settings are in other modules. For example, you create page meta tag rules under SEO & Discoverability and global custom preferences under Site Development > System Object Types.

- **[Configure Organization Locales for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_organization_locales.htm&release=264.0.0&type=5)**  
    Set locale settings for both your overall organization and the org’s storefronts.
- **[Cross Cloud Trust for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_cross_cloud_trust_overview.htm&release=264.0.0&type=5)**  
    Use tenant groups to configure and manage trust setup across clouds and services.
- **[Security Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_security.htm&release=264.0.0&type=5)**  
    Configure Business Manager security settings. Unified Authentication links the login of all Business Manager instances to the Account Manager login.
- **[Configure Page Meta Tags in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_page_meta_tags.htm&release=264.0.0&type=5)**  
    Create rule-based page meta tag content for catalogs and libraries. You can create up to 50 definitions for each instance.
- **[Sequence Numbers in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_sequence_numbers.htm&release=264.0.0&type=5)**  
    Use B2C Commerce to configure sequence numbers for both single sites and entire orgs. B2C Commerce uses sequence numbers as unique identifiers for automatically generated object instances.
- **[Configure Retention Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_retention_settings.htm&release=264.0.0&type=5)**  
    Configure the lifetime of inventory and product price records that no longer reference products. You can also configure the lifetime for coupon redemptions and for lists created by anonymous shoppers. These lists are typically wish lists and gift registries.
- **[Site Time Zone for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_site_time_zone.htm&release=264.0.0&type=5)**  
    Set the time zone for site-specific user interactions and tasks. Site-specific time zones affect any functionality defined with time periods, such as promotions.
- **[Set Instance Time Zone in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_instance_time_zone.htm&release=264.0.0&type=5)**  
    Set the time zone for tasks that aren't site-specific, such as scheduled and automated processes.
- **[Analyze GMV Reports in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_site_brand_and_billing_entity.htm&release=264.0.0&type=5)**  
    Use the site brand and billing entity in Business Manager to analyze gross merchandise value (GMV) reports.
- **[Configure OAuth2 Providers for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_oauth2_providers.htm&release=264.0.0&type=5)**  
    Configure OAuth2 providers so that users can authorize through external providers, such as GitHub or Microsoft.
- **[Create Global Custom Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_global_custom_preferences.htm&release=264.0.0&type=5)**  
    Create, view, and edit global custom preferences. Start by creating custom preference attributes and then add them to an attribute grouping.
- **[Set Feature Switches in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&release=264.0.0&type=5)**  
    Salesforce B2C Commerce keeps certain new features turned off by default, to prevent disruption to your existing sites. Use feature switches, sometimes called feature toggles, to turn on new features only when your site is ready.