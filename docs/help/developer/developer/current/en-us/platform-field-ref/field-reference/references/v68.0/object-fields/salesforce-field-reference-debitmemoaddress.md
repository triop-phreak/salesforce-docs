---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 395b7f17e83d800298939e703c113462c592a1aebff99a61bc8ee6ca435f1e93
title: DebitMemoAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-debitmemoaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-debitmemoaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72f50f4285954418c100fe3474568412374b1890192603cdc28a394bc256fd45
products:
  - Salesforce Platform
---

# DebitMemoAddress

Represents the buyer's address information, which is used to determine the tax amount for a buyer when a debit memo is issued. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DebitMemoAddress in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Address|address| | | | |
|`City`|City|string| |40| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DebitMemoAddressNumber`|Name|string| |255| | |
|`DebitMemoId`|Debit Memo ID|reference| |18| | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`Id`|Debit Memo Address ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`Longitude`|Longitude|double| | |18|15|
|`PostalCode`|Postal Code|string| |20| | |
|`State`|State|string| |80| | |
|`Street`|Street|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## DebitMemoAddressHistory

History for tracked fields of DebitMemoAddress.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DebitMemoAddressId`|Debit Memo Address ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Debit Memo Address History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

