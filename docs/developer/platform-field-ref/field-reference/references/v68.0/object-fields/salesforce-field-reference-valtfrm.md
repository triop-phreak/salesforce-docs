---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4950ae88685d43dbc6949a50c20856d25a2709caeb4a23562a99342738cfdf5f
title: ValTfrm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-valtfrm.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-valtfrm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c211468d22b62069b2d62f833b2f9e5d10d8a929c9c0fc65278e9e864e6c6332
products:
  - Salesforce Platform
---

# ValTfrm

Represents mappings between fields and attributes. Enrichment rules are part of a decomposition rule, and are used to propagate data to fulfillment order lines. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ValTfrm in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Value Transformation ID|id| |18| | |
|`InputDate`|Input Date|date| | | | |
|`InputDatetime`|Input Datetime|datetime| | | | |
|`InputNumber`|Input Number|double| | |20|4|
|`InputPicklistValueId`|Attribute Picklist Value ID|reference| |18| | |
|`InputString`|Input String|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInputBoolean`|Input Boolean|boolean| | | | |
|`IsOutputBoolean`|Output Boolean|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OutputDate`|Output Date|date| | | | |
|`OutputDatetime`|Output Datetime|datetime| | | | |
|`OutputNumber`|Output Number|double| | |20|4|
|`OutputPicklistValueId`|Attribute Picklist Value ID|reference| |18| | |
|`OutputString`|Output String|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ValueTransformGroupId`|Value Transformation Groups ID|reference| |18| | |

## ValTfrmHistory

History for tracked fields of ValTfrm.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Value Transformation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ValTfrmId`|Value Transformation ID|reference| |18| | |

