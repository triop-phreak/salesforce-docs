---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a63e977146009c79ccd3d8a576c207150fd7c1eedde9901103f44f80177e674
title: BillingForecast
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billingforecast.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billingforecast.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55b0641c041ab8c9cae388e41a4566b6466879aa865b9a613b121fa117d773a2
products:
  - Salesforce Platform
---

# BillingForecast

Represents forecasted invoice lines generated from billing schedules before actual invoicing occurs. This object is available in API version 68.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BillingForecast in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`BillingAccountId`|Billing Account ID|reference| |18| | |
|`BillingArrangementId`|Billing Arrangement ID|reference| |18| | |
|`BillingMethod`|Billing Method|picklist| |255| | |
|`BillingPeriodEndDate`|Billing Period End Date|date| | | | |
|`BillingPeriodStartDate`|Billing Period Start Date|date| | | | |
|`BillingScheduleGroupId`|Billing Schedule Group ID|reference| |18| | |
|`BillingScheduleId`|Billing Schedule ID|reference| |18| | |
|`BillingTerm`|Billing Term|int|9| | | |
|`BillingTermUnit`|Billing Term Unit|picklist| |255| | |
|`Category`|Category|picklist| |255| | |
|`ChargeAmount`|Charge Amount|currency| | |18|2|
|`ChargeType`|Charge Type|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Billing Forecast ID|id| |18| | |
|`InvoiceBatchRunId`|Invoice Batch Run ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentTermId`|Payment Term ID|reference| |18| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductName`|Product Name|string| |255| | |
|`Quantity`|Quantity|double| | |18|2|
|`ReferenceEntityId`|Reference Entity ID|reference| |18| | |
|`ReferenceEntityItemId`|Reference Entity Item ID|reference| |18| | |
|`ReferenceRecordId`|Reference Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitPrice`|Unit Price|currency| | |18|2|

## BillingForecastShare

Sharing for BillingForecast.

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

