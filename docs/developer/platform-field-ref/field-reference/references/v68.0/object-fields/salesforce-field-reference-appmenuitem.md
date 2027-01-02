---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dae2de58832d6edddd2caf0ee94ec4b751f1593a5f27b224cb0a555671f6a53f
title: AppMenuItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appmenuitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appmenuitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db9505adfe084b545c04e03cd99cceb54f51d30c7e5c0f1527c39008f0266b24
products:
  - Salesforce Platform
---

# AppMenuItem

Represents the organization’s default settings for items in the app menu or App Launcher.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AppMenuItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appmenuitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationId`|Application ID|reference| |18| | |
|`CanvasAccessMethod`|The configured access method for the canvas application|picklist| |255| | |
|`CanvasEnabled`|Is this a canvas-enabled application|boolean| | | | |
|`CanvasOptions`|The options to hide publisher header or publisher share button|string| |255| | |
|`CanvasReferenceId`|The identifier used to render the canvas application.|string| |18| | |
|`CanvasSelectedLocations`|The selected/supported locations of the canvas application|string| |255| | |
|`CanvasUrl`|The canvas URL for the canvas application|url| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |250| | |
|`IconUrl`|Icon URL|url| |255| | |
|`Id`|AppMenuItem ID|id| |18| | |
|`InfoUrl`|Info URL|url| |255| | |
|`IsAccessible`|Is Accessible|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRegisteredDeviceOnly`|App requires a registered mobile device|boolean| | | | |
|`IsUsingAdminAuthorization`|IsUsingAdminAuthorization|boolean| | | | |
|`IsVisible`|Is Visible|boolean| | | | |
|`Label`|Label|string| |250| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LogoUrl`|Logo Image URL|url| |255| | |
|`MobileAppBinaryId`|ID for the related mobile app binary|string| |255| | |
|`MobileAppInstallUrl`|URL to install the mobile app|url| |255| | |
|`MobileAppInstalledDate`|Date the mobile app was most recently installed|datetime| | | | |
|`MobileAppInstalledVersion`|Most recently installed version of the mobile app|string| |255| | |
|`MobileAppVer`|Version of the mobile app|string| |255| | |
|`MobileDeviceType`|Type of mobile device|string| |255| | |
|`MobileMinOsVer`|Minimum required mobile device OS version|string| |255| | |
|`MobilePlatform`|Mobile device OS platform|picklist| |255| | |
|`MobileStartUrl`|Mobile Start URL|url| |255| | |
|`Name`|Developer Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |80| | |
|`SortOrder`|Sort Order|int|9| | | |
|`StartUrl`|Start URL|url| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|App Type|picklist| |255| | |
|`UserSortOrder`|User Sort Order|int|9| | | |

