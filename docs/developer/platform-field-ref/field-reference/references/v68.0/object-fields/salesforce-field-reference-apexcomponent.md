---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08e689e1a106bcd48ca43931747b77ed52bde7aa6214e135cb8adcff7c5dca3f
title: ApexComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apexcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apexcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7369b591e7706d921311455a30c769a884dacc86483409570d359d6e7fa2ae6
products:
  - Salesforce Platform
---

# ApexComponent

Represents a definition for a custom component that can be used in a Visualforce page alongside standard components such as \<apex:relatedList> and \<apex:dataTable>.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexComponent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apexcomponent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiVersion`|Api Version|double| | |18|1|
|`ControllerKey`|Controller Key|string| |255| | |
|`ControllerType`|Controller Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |4000| | |
|`Id`|Visualforce Component ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Markup`|Markup|textarea| |1048576| | |
|`MasterLabel`|Label|string| |80| | |
|`Name`|Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

