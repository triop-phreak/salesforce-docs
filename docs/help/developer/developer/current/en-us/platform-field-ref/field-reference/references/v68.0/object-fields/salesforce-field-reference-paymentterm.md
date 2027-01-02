---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20d6407193deddefc6d1a5bf69c6fa453c9863f1f8757f0042c9b3a895d9c287
title: PaymentTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentterm.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94c6896b84010f7252bfac850f97c51212efe16785cc70baefde2fe4ffa9f8d3
products:
  - Salesforce Platform
---

# PaymentTerm

Defines your company's method and expectations for receiving payment. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentTerm](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentterm.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`Id`|Payment Term ID|id| |18| | |
|`IsDefault`|Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PaymentTermHistory

History for tracked fields of PaymentTerm.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Term History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentTermId`|Payment Term ID|reference| |18| | |

