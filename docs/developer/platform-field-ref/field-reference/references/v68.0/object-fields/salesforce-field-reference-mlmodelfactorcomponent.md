---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e75e825d9e40095563e406465627c1831c8d9a1d2bcb12a98a5ceedfc6deaf67
title: MLModelFactorComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mlmodelfactorcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mlmodelfactorcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 169868e5ada9bd81cace96ebd7048f9880add7715e4acb1e85a4ee4a3bd0ad58
products:
  - Salesforce Platform
---

# MLModelFactorComponent

Represents information about the related MLModelFactor. For example, this object can represent a field value or a field range such as “Title = CEO” or “Annual Revenue >10000000”. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MLModelFactorComponent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mlmodelfactorcomponent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FactorLabelKey`|Factor Label Key|string| |255| | |
|`FeatureType`|Feature Type|picklist| |255| | |
|`FeatureValue`|Feature Value|string| |255| | |
|`Id`|ML Model Factor Components ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LeftHandDerivedField`|Left Hand Derived Field|string| |120| | |
|`ModelFactorId`|ML Model Factor ID|reference| |18| | |
|`ModelId`|ML Model ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`Operator`|Operator|picklist| |255| | |
|`RightHandDerivedField`|Right Hand Derived Field|string| |120| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|string| |120| | |

