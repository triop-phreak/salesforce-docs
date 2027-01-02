---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 513e57db57ee0afd0970bc1a1b68c99e2e348a948ec412de2b64b20e5abbb3fc
title: PaymentRetryRuleSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentretryruleset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentretryruleset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ed73169ca963b970c4d74bc178769e2d1c2e2f89dbd247cdd04559e5e2cd7b0
products:
  - Salesforce Platform
---

# PaymentRetryRuleSet

Represents the payment retry rule definition that defines how failed payments are retried based on the error codes across various retry categories. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PaymentRetryRuleSet in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CanUseAltrnPaymentMethod`|Use Alternate Payment Method|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultIntervalUnit`|Default Interval Unit|picklist| |255| | |
|`DefaultIntervalValue`|Default Interval Value|string| |40| | |
|`DefaultMaximumRetryCount`|Default Maximum Retry Count|int|9| | | |
|`DefaultRetryIntervalType`|Default Retry Interval Type|picklist| |255| | |
|`Description`|Description|string| |255| | |
|`Id`|Payment Retry Rule Set ID|id| |18| | |
|`IsDefaultRuleSet`|Default Rule Set|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PaymentRetryRuleSetHistory

History for tracked fields of PaymentRetryRuleSet.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Retry Rule Set History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentRetryRuleSetId`|Payment Retry Rule Set ID|reference| |18| | |

