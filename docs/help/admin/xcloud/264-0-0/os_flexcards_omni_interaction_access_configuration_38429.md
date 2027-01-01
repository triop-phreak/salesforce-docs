---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94436778fa7ef66599cd07e0cdea1f389b0583b0b1f3a67412bd9eb9ef7be8a5
title: Flexcards Omni Interaction Access Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_omni_interaction_access_configuration_38429.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_omni_interaction_access_configuration_38429.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3ccb9582eb1aa5dbc03f1cb7be9099a05a1b0d73316125b709574963c35e18f
description: In Omnistudio, limit access to data sources and update cache settings for the Omni UI Card object (Flexcard) across your org. Enable and disable data source types for an org, profile, or user level. Disable caching on the Platform Cache for all Flexcards. Enable Flexcards to cache asynchronously without waiting for the full caching process to finish.
products:
  - Omnistudio
release: "264"
---
# Flexcards Omni Interaction Access Configuration

In Omnistudio, limit access to data sources and update cache settings for the Omni UI Card object (Flexcard) across your org. Enable and disable data source types for an org, profile, or user level. Disable caching on the Platform Cache for all Flexcards. Enable Flexcards to cache asynchronously without waiting for the full caching process to finish.

![Omni ­Interaction ­Access ­Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omni_interaction_access_configuration.png)

- **[Disable Platform Cache for Flexcards in Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_disable_platform_cache_for_flexcards_in_omnistudio_38435.htm&release=264.0.0&type=5)**  
    To get the latest available data from the database, disable caching for all Flexcards in Omnistudio. Flexcards, custom labels, and profile data load from the **VlocityMetadata** partition of the Platform Cache when the card is active and viewed from a record page or a community page by the end user.
- **[Enable Async Card Caching for Flexcards in Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_async_card_caching_for_flexcards_in_omnistudio_38521.htm&release=264.0.0&type=5)**  
    Use the Future Method to enable card caching to run in sync with the Flexcard UI in Omnistudio. Future method calls are async calls made by an Apex class.
- **[Disable User Information Caching for Flexcards in Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_disable_user_information_caching_for_flexcards_in_omnistudio_38605.htm&release=264.0.0&type=5)**  
    Disable user information caching in the session cache for Flexcards in Omnistudio. Flexcards keep stored user profile data on the **VlocityMetadata** partition of the Platform Cache. The `Cards.UserTrigger` caches the user after their information updates, and removes the cached user after the user is disabled or deleted.
- **[Manage Flexcard Data Source Org Access in Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_manage_flexcard_data_source_org_access_in_omnistudio_38656.htm&release=264.0.0&type=5)**  
    Enable or disable specific Flexcard data sources in Omnistudio for your entire org. By default, all data source types are enabled for an organization.
- **[Manage Flexcard Data Source User and Profile Access in Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_manage_flexcard_data_source_user_and_profile_access_in_omnistudio_38702.htm&release=264.0.0&type=5)**  
    Enable or disable specific Flexcard data sources for an Omnistudio profile or user. For example, prevent admins with limited permissions from using more complex data sources like an Apex REST or Apex Remote.