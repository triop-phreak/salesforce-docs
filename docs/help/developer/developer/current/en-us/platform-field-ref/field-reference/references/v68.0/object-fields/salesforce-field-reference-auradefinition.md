---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab58e87647574c064375e2b1a1492efbdb2def4507e4b79cf8c72f614670e6f6
title: AuraDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-auradefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-auradefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d464f04c12999a8224270c431d90eb6c73f4d1170542ad390d3282c061e60465
products:
  - Salesforce Platform
---

# AuraDefinition

Represents an Aura component definition, such as component markup, a client-side controller, or an event. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AuraDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_auradefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuraDefinitionBundleId`|Aura Component Bundle ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefType`|Definition Type|picklist| |255| | |
|`Format`|Format|picklist| |255| | |
|`Id`|Lightning Component Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Source`|Source|textarea| |1000000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

