---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8a1785e4b1ccad6925e8f925a605366c1050bbbab417ab323abd894377e13b7
title: RevenueTransactionErrorLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-revenuetransactionerrorlog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-revenuetransactionerrorlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaa0d70a0598f10d6d67a86e19d05ff17935ad89e9a7b5f6e21cc717da99989b
products:
  - Salesforce Platform
---

# RevenueTransactionErrorLog

Contains information about errors that occurred while processing a request. The error record persists until another error with the same category, primary record, and (optionally) related record occurs. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RevenueTransactionErrorLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_revenuetransactionerrorlog.htm) in the *Billing Guide*, *Communications, Media, Energy and Utilities (CME) Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AsyncOperationTrackerId`|Revenue Async Operation ID|reference| |18| | |
|`BillingScheduleGroupId`|Billing Schedule Group ID|reference| |18| | |
|`Category`|Category|picklist| |255| | |
|`ConfiguratorErrorMessage`|Configurator Error Message|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|string| |255| | |
|`ErrorLogNumber`|Error Log Number|string| |255| | |
|`ErrorMessage`|Error Message|textarea| |2000| | |
|`Id`|Revenue Transaction Error Log ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PrimaryRecord2Id`|Primary Record 2 ID|reference| |18| | |
|`PrimaryRecordId`|Primary Record ID|reference| |18| | |
|`PrimaryTextRecord`|Primary Text Record ID|string| |255| | |
|`RelatedRecord2Id`|Related Record 2 ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`Request`|Request|textarea| |131072| | |
|`RequestIdentifier`|Request Identifier|string| |255| | |
|`Severity`|Severity|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## RevenueTransactionErrorLogShare

Sharing for RevenueTransactionErrorLog.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

