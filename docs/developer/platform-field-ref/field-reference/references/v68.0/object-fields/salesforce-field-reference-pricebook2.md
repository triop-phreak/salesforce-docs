---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd25024ffc19efdccbab1504ab44b09fbbf99434c691a16104a96fd2b1ab29f4
title: Pricebook2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pricebook2.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pricebook2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 582e7a1ac557ee545f2537f42a4984ce210c110f84b29b1f609a9d553faaccf9
products:
  - Salesforce Platform
---

# Pricebook2

Represents a price book that contains the list of products that your org sells.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Pricebook2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebook2.htm) in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Field Service Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CostBookId`|CostBook ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`GlobalKey`|Global Key|string| |80| | |
|`Id`|Price Book ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsArchived`|Archived|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsStandard`|Is Standard Price Book|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Price Book Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ValidFrom`|Valid From|datetime| | | | |
|`ValidTo`|Valid To|datetime| | | | |

## Pricebook2History

Represents historical information about changes that have been made to the standard fields of the associated Pricebook2, or to any custom fields with history tracking enabled. This object is available in API version and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Pricebook2History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebook2history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Price Book History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`Pricebook2Id`|Price Book ID|reference| |18| | |

