---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2a21e9a6c83109f05d7516a84846ed12d1da85e5e63c71eaf8b0462091246ef
title: PaymentRetryRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentretryrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentretryrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 941fb0da4f0a3c7ca0ae66a4e0027bf2dc547bca196375a2c7581d3cc1af12f5
products:
  - Salesforce Platform
---

# PaymentRetryRule

Represents the specific payment retry rule for a failed payment schedule item. Each rule defines actionable parameters such as the maximum number of retries for the failed records and time intervals between subsequent retry attempts. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PaymentRetryRule in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`Id`|Payment Retry Rule ID|id| |18| | |
|`IntervalUnit`|Interval Unit|picklist| |255| | |
|`IntervalValue`|Interval Value|string| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumRetryCount`|Maximum Retry Count|int|9| | | |
|`PaymentGatewayErrorCategory`|Payment Gateway Error Category|picklist| |255| | |
|`PaymentGatewayErrorCode`|Payment Gateway Error Code|string| |255| | |
|`PaymentGatewayId`|Payment Gateway ID|reference| |18| | |
|`PaymentRetryRuleNumber`|Payment Retry Run Number|string| |255| | |
|`PaymentRetryRuleSetId`|Payment Retry Rule Set ID|reference| |18| | |
|`RetryIntervalType`|Retry Interval Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PaymentRetryRuleHistory

History for tracked fields of PaymentRetryRule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Retry Rule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentRetryRuleId`|Payment Retry Rule ID|reference| |18| | |

