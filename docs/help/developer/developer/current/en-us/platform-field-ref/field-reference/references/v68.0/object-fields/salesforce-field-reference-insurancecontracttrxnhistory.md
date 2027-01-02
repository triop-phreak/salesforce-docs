---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 551ecece80e8f3842dd3ccab8f692a85ee1aa22a7f5fc380231e84e60144fc96
title: InsuranceContractTrxnHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancecontracttrxnhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancecontracttrxnhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e31d63399945707d6ff0de583da125bd87a0f945fa36c5cc0032ba47cb374c56
products:
  - Salesforce Platform
---

# InsuranceContractTrxnHistory

History for tracked fields of InsuranceContractTrxn.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Contract Transaction History ID|id| |18| | |
|`InsuranceContractTrxnId`|Insurance Contract Transaction ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

