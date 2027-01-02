---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd49707164f292adc4f61c0bfb563ee1761c1f9a7a6917ce1f0c005ff270222d
title: IdentityResolutionHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-identityresolutionhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-identityresolutionhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2617e410d4d6a97046b01bedb1ba5f6e54713b9d38dd3bd24750c850c90820a0
products:
  - Salesforce Platform
---

# IdentityResolutionHistory

History for tracked fields of IdentityResolution.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Identity Resolution History ID|id| |18| | |
|`IdentityResolutionId`|Identity Resolution ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

