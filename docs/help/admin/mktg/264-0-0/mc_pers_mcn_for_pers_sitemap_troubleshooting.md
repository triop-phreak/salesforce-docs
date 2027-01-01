---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d90f8509a6caa0b7d81754d7fc4b38e6eb7f787d90ef793acc7110e007162982
title: Troubleshooting Your Sitemap Conversion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_sitemap_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2e2d0a8a76b317d69d642fdfaf4dc9973c6dc981581e17a642a8d9153140d7c
description: We’ve outlined many of the modifications the sitemap converter tool makes to a Marketing Cloud Personalization sitemap during conversion. When reviewing changes to your converted sitemap, use this information as general guidance to locate areas requiring manual intervention or added attention.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Troubleshooting Your Sitemap Conversion

We’ve outlined many of the modifications the sitemap converter tool makes to a Marketing Cloud Personalization sitemap during conversion. When reviewing changes to your converted sitemap, use this information as general guidance to locate areas requiring manual intervention or added attention.

- **[Sitemap Conversion Quicklook](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_mod_quicklook.htm&release=264.0.0&type=5)**  
    This table groups sitemap modifications into general areas, and provides guidelines for necessary changes in those areas. When converting the Marketing Cloud Personalization sitemap for use in Data 360, refer back to this article for general guidance, or use it as a checklist to help track modifications as you check them.
- **[Sitemap Consent Management](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_consent_mgmt.htm&release=264.0.0&type=5)**  
    Both the Marketing Cloud Personalization and Data 360 Web SDKs provide APIs for managing user consent preferences. Use these examples to update consent status, retrieve current consents, and listen for consent change events in your Data 360 sitemap.
- **[Sitemap and Data Ingestion](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_and_data_ingestion.htm&release=264.0.0&type=5)**  
    Use these guidelines and descriptions when modifying sitemap event types, custom catalog attributes, content zone properties, and replacing campaign response with Web Personalization Manager and sitemap transformers.
- **[Sitemap Namespace Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_namespace_settings.htm&release=264.0.0&type=5)**  
    When modifying the sitemap, keep these namespace and global object settings in mind.
- **[Sitemap Initialization and Module Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_initialization_and_module_settings.htm&release=264.0.0&type=5)**  
    The Marketing Cloud Personalization Web SDK and Data 360 Web SDK initialization patterns differ. The Data 360 Web SDK also includes specialized modules to enable specific functions like Web Personalization Manager and flicker defense. Use these examples when modifying the Data 360 Web SDK.
- **[Cookie and Identity SDK Differences](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_cookie_id_sdk_diffs.htm&release=264.0.0&type=5)**  
    The Marketing Cloud Personalization and Salesforce Personalization SDK differ in what identity cookies they use and how cookie security is configured. Anonymous ID management configuration is identical for both SDKs.
- **[Content Zone Handling Differences](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_content_zone_handling_diffs.htm&release=264.0.0&type=5)**  
    How content zone handling is configured is different between the Marketing Cloud Personalization and Data 360 SDKs.
- **[Deprecated Methods](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_deprecated_methods.htm&release=264.0.0&type=5)**  
    Certain methods that exist in the Marketing Cloud Personalization SDK aren’t included in the Data 360 SDK, because they aren’t used by Salesforce Personalization. Use this reference to determine what to use instead.
- **[Available Utility Functions](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_available_utility_functions.htm&release=264.0.0&type=5)**  
    Though the SalesforceInteractions.mcis namespace is removed in Salesforce Personalization, many other utility functions remain available through other namespaces. These utility objects and their methods work the same way in both SDKs.
- **[Moved or Renamed Features](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_moved_or_renamed_features.htm&release=264.0.0&type=5)**  
    These Marketing Cloud Personalization Web SDK features were either moved or renamed in the Data 360 Web SDK.
- **[Removed Features](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_removed_features.htm&release=264.0.0&type=5)**  
    These Marketing Cloud Personalization Web SDK features were removed from the Data 360 Web SDK. They have no direct equivalent in Salesforce Personalization.