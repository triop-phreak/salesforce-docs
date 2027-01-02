---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 661c7eae2da420e958fc675fe9a5f778f88390e1911944af327ae6173f179932
title: ESignatureEnvelopeConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-esignatureenvelopeconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-esignatureenvelopeconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db599222ac355c70b1a6972862cc380572c0676d881b8afa62007e7f921a4f81
products:
  - Salesforce Platform
---

# ESignatureEnvelopeConfig

The notification-specific settings for integrating with external eSignature providers. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ESignatureEnvelopeConfig in the *Salesforce Contracts Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`ExpirationPeriod`|Expiration Period|int|9| | | |
|`ExpirationWarningPeriod`|Expiration Warning Period|int|9| | | |
|`FirstReminderPeriod`|First Reminder Period|int|9| | | |
|`Id`|Electronic Signature Envelope Config ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsExpirationEnabled`|Expiration Enabled|boolean| | | | |
|`IsReminderEnabled`|Reminder Enabled|boolean| | | | |
|`IsVendorDefaultNtfcnEnabled`|Vendor Default Notification Enabled|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ReminderIntervalPeriod`|Reminder Interval Period|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetObjectName`|Target Object Name|picklist| |255| | |
|`Vendor`|Vendor|picklist| |255| | |
|`VendorAccountIdentifier`|Vendor Account Identifier|string| |255| | |

