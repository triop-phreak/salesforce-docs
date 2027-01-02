---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c03e33370a63b29825c44cf5342400e9f7bb8bcfb2e5b1576baf0cd48e7c7b23
title: SetupEntityAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-setupentityaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-setupentityaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2754c0dc095ac98b92262a3345502c37393d4df19bc1f6da3335a88e5cf5f4b7
products:
  - Salesforce Platform
---

# SetupEntityAccess

Represents the enabled setup entity access settings (such as for Apex classes) for the parent PermissionSet. This object is available in API version 25.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SetupEntityAccess](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_setupentityaccess.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|SetupEntityAccess ID|id| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SetupEntityId`|Setup Entity ID|reference| |18| | |
|`SetupEntityType`|Setup Entity Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

