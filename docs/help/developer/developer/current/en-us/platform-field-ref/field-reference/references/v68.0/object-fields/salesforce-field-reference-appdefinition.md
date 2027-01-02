---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dead274b3f6cf7c996db5e38329e15c682f11ba1633bde92daa3bdb6a39b2cab
title: AppDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3ce133340ce6be308d5405805f609884c6eb5d607ff45b26fd02cde5c43e285
products:
  - Salesforce Platform
---

# AppDefinition

Represents the metadata of an app and its navigation items. Metadata is returned only for apps that the current user can access. This object is available in API version 43.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AppDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appdefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Description`|Description|string| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`DurableId`|Durable ID|string| |255| | |
|`HeaderColor`|Header Color|string| |20| | |
|`Id`|App Definition ID|id| |18| | |
|`IsLargeFormFactorSupported`|Is Large Form Factor Supported|boolean| | | | |
|`IsMediumFormFactorSupported`|Is Medium Form Factor Supported|boolean| | | | |
|`IsNavAutoTempTabsDisabled`|Is Navigation Menu Automatically Create Temporary Tabs Disabled|boolean| | | | |
|`IsNavPersonalizationDisabled`|Is Navigation Menu Personalization Disabled|boolean| | | | |
|`IsNavTabPersistenceDisabled`|Is Clearing Workspace Tabs Enabled|boolean| | | | |
|`IsOmniPinnedViewEnabled`|Is Omni-Channel Sidebar Enabled|boolean| | | | |
|`IsOverrideOrgTheme`|Is Org Theme Overridden|boolean| | | | |
|`IsSmallFormFactorSupported`|Is Small Form Factor Supported|boolean| | | | |
|`Label`|Label|string| |1000| | |
|`LogoUrl`|Logo URL|url| |255| | |
|`MasterLabel`|Master Label|string| |40| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`NavType`|Navigation Type|picklist| |255| | |
|`UiType`|UI Type|picklist| |255| | |
|`UtilityBar`|Utility Bar Name|string| |80| | |

