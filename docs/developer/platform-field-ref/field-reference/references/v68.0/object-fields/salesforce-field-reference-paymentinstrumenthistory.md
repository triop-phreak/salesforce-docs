---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cd3a30c53fb222f008d74462f7f16938a9e4acaa3d14e56680d79259dce99b7
title: PaymentInstrumentHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentinstrumenthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentinstrumenthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 522970db58567fe2786014fb5555653ef0af9116208d268c0d4fa8aaabbd685e
products:
  - Salesforce Platform
---

# PaymentInstrumentHistory

History for tracked fields of PaymentInstrument.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Instrument History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentInstrumentId`|Payment Instrument ID|reference| |18| | |

