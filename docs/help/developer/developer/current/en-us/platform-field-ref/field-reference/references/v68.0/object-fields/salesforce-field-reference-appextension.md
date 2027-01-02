---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db3f40805cb2685a7b89e16597ae68f369d7e7857ace27e71986ca126150d64c
title: AppExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appextension.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bdfd1d8268a6362d6e7f6f992abc66d28a880b9fe58c5b98628373e39050f77
products:
  - Salesforce Platform
---

# AppExtension

Represents a connection between the Field Service mobile app and another app, typically for passing record data to the Salesforce mobile app or other apps. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AppExtension](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appextension.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppExtensionLabel`|Label|string| |255| | |
|`AppExtensionName`|Name|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FieldServiceMobileSettingsId`|Field Service Mobile Settings ID|reference| |18| | |
|`Id`|App Extension ID|id| |18| | |
|`InstallationUrl`|Installation URL|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LaunchValue`|Launch Value|string| |255| | |
|`ScopedToObjectTypes`|Scoped To Object Types|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

