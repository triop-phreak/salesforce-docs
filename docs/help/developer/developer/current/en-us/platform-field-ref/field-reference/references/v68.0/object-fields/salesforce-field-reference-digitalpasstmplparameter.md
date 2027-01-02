---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad087a9cbcad96655cd52960dc57fe1aa8eb9f7c5073ec78ffaa093b737ddb05
title: DigitalPassTmplParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-digitalpasstmplparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-digitalpasstmplparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c24bb517a464817e4edb180b0dc393bd12f7ef11b643a2482c0cc11a7938d0b4
products:
  - Salesforce Platform
---

# DigitalPassTmplParameter

Represents a specific, configurable data field within a digital pass template. It defines the content type such as text, date, or image, and properties such as label and visibility, for a particular section of the pass. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DigitalPassTmplParameter in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataType`|Data Type|picklist| |255| | |
|`DefaultValue`|Default Value|string| |255| | |
|`DigitalPassTemplateId`|Digital Pass Template ID|reference| |18| | |
|`Id`|Digital Pass Template Attr ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRequired`|Required|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## DigitalPassTmplParameterHistory

History for tracked fields of DigitalPassTmplParameter.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DigitalPassTmplParameterId`|Digital Pass Template Attr ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Digital Pass Template Parameter History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

