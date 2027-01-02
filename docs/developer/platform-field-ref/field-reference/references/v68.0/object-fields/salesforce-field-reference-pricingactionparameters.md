---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f53835c43b789c9fd1c8b61268581373d2597ce8e500f826e2aec1d57f011c1
title: PricingActionParameters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pricingactionparameters.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pricingactionparameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f7c04fd8fb15e37194d377e054616b6adc3492cf1fb8f8e94d848a856e6f17b
products:
  - Salesforce Platform
---

# PricingActionParameters

Represents a pricing action associated to a context definition and a pricing procedure. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PricingActionParameters in the *Salesforce Pricing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContextDefinition`|Context Definition|string| |255| | |
|`ContextMapping`|Context Mapping|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`EffectiveFrom`|Effective From|datetime| | | | |
|`EffectiveTo`|Effective To|datetime| | | | |
|`Id`|Pricing Action Parameter ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ObjectName`|Object Name|picklist| |255| | |
|`PricingProcedure`|Pricing Procedure|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

