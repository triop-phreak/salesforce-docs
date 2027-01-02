---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc6f6fad857d6bc7c19729d0c60cc6beb831ab2e5bb679d15d6dd9993cbf5dba
title: ProductAttributeDefinitionHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productattributedefinitionhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productattributedefinitionhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aecd8111c417c9d8dcf11b055e6f06f75ee3db3188a9d18f1bc3dc43b64df572
products:
  - Salesforce Platform
---

# ProductAttributeDefinitionHistory

History for tracked fields of ProductAttributeDefinition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Attribute Definition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductAttributeDefinitionId`|Product Attribute Definition ID|reference| |18| | |

