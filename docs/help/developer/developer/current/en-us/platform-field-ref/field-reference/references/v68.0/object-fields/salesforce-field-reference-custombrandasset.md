---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b6dbaba70485a11874b81dc5ddc3a00ded0b1b5fd5b32f3ba3e9b493e1383fb
title: CustomBrandAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-custombrandasset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-custombrandasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b762623070194a9208db92a571358520169351c290185354cdac0a33e07ad51c
products:
  - Salesforce Platform
---

# CustomBrandAsset

Represents a branding element in a custom branding scheme. For example, a color, logo image, header image, or footer text. A CustomBrandAsset can apply to an Experience Cloud site or to an org using the Salesforce mobile app. This object is available in API version 28.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CustomBrandAsset](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_custombrandasset.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetCategory`|Asset Category|picklist| |40| | |
|`AssetSourceId`|Asset source ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomBrandId`|Custom Brand ID|reference| |18| | |
|`Id`|Custom Brand Asset ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Modified Date|datetime| | | | |
|`TextAsset`|Text Asset|string| |333| | |

