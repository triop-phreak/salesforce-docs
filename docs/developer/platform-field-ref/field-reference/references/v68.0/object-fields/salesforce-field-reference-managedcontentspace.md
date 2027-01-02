---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff6ae2f11b37d81f9f5d2834a9425b5cf7ac726b345893453fb6899b95318434
title: ManagedContentSpace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-managedcontentspace.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-managedcontentspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa90f1c9dc7d3d4ee01319f494276fa5ede83e9e312fc5ad45dd02b0b72d4716
products:
  - Salesforce Platform
---

# ManagedContentSpace

Represents the complete instance of a Salesforce CMS workspace that stores managed content. Users and groups with designated permissions can access and manage the content in a CMS workspace. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ManagedContentSpace](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_managedcontentspace.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultLanguage`|Default language|picklist| |255| | |
|`Description`|Description|textarea| |255| | |
|`Id`|Managed Content Space ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Managed Content Space Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

