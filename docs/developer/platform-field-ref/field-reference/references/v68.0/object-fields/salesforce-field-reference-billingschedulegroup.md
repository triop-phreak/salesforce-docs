---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd533b7b6c3fb4295415ad930a3230e61d9f8575ce227b4d3ce9f159bb598bdf
title: BillingScheduleGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billingschedulegroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billingschedulegroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8cc196ba0b7b5a899f76c9471eeb9c79dee30c9da579804210d26baa972ecfb
products:
  - Salesforce Platform
---

# BillingScheduleGroup

Represents a consolidated view of all billing schedules related to the order items generated from one asset, including new orders and amendment orders. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BillingScheduleGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_billingschedulegroup.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AnchorProdtBillingSchdGrpId`|Billing Schedule Group ID|reference| |18| | |
|`BillDayOfMonth`|Period Boundary Day|int|9| | | |
|`BillToContactId`|Contact ID|reference| |18| | |
|`BillingAccountId`|Account ID|reference| |18| | |
|`BillingAddress`|Billing Address|address| | | | |
|`BillingArrangementId`|Billing Arrangement ID|reference| |18| | |
|`BillingCity`|Billing City|string| |40| | |
|`BillingCountry`|Billing Country|string| |80| | |
|`BillingGeocodeAccuracy`|Billing Geocode Accuracy|picklist| |40| | |
|`BillingLatitude`|Billing Latitude|double| | |18|15|
|`BillingLongitude`|Billing Longitude|double| | |18|15|
|`BillingMethod`|Billing Method|picklist| |255| | |
|`BillingPostalCode`|Billing Postal Code|string| |20| | |
|`BillingResumptionDate`|Billing Resumption Date|date| | | | |
|`BillingScheduleGroupNumber`|Name|string| |255| | |
|`BillingStartMonth`|Period Boundary Start Month|picklist| |255| | |
|`BillingState`|Billing State|string| |80| | |
|`BillingStreet`|Billing Street|textarea| |255| | |
|`BillingSuspensionDate`|Billing Suspension Date|date| | | | |
|`BillingTerm`|Billing Term|int|9| | | |
|`BillingTermUnit`|Billing Term Unit|picklist| |255| | |
|`BillingTreatmentId`|Billing Treatment ID|reference| |18| | |
|`BillingType`|Billing Type|picklist| |255| | |
|`BindingInstanceId`|BindingInstance ID|reference| |18| | |
|`CancellationDate`|Cancellation Date|date| | | | |
|`Controller`|Controller|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EffectiveNextBillingDate`|Effective Next Billing Date|date| | | | |
|`EndDate`|End Date|date| | | | |
|`ExternalBindingInstance`|External Binding Instance|string| |40| | |
|`ExternalRefRecordIdentifier`|External Reference Record Identifier|string| |40| | |
|`Id`|Billing Schedule Group ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`NextBillingDateOverride`|Next Billing Date Override|date| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentTermId`|Payment Term ID|reference| |18| | |
|`PeriodBoundary`|Period Boundary|picklist| |255| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductName`|Product Name|string| |255| | |
|`ProrationPolicyId`|Proration Policy ID|reference| |18| | |
|`ReferenceEntityId`|Asset ID|reference| |18| | |
|`ReferenceRecordId`|ID|reference| |18| | |
|`SavedPaymentMethodId`|Saved Payment Method ID|reference| |18| | |
|`ShipFromAddress`|Ship From Address|address| | | | |
|`ShipFromCity`|Ship From City|string| |40| | |
|`ShipFromCountry`|Ship From Country|string| |80| | |
|`ShipFromGeocodeAccuracy`|Ship From Geocode Accuracy|picklist| |40| | |
|`ShipFromLatitude`|Ship From Latitude|double| | |18|15|
|`ShipFromLongitude`|Ship From Longitude|double| | |18|15|
|`ShipFromPostalCode`|Ship From Postal Code|string| |20| | |
|`ShipFromState`|Ship From State|string| |80| | |
|`ShipFromStreet`|Ship From Street|textarea| |255| | |
|`ShippingAddress`|Shipping Address|address| | | | |
|`ShippingCity`|Shipping City|string| |40| | |
|`ShippingCountry`|Shipping Country|string| |80| | |
|`ShippingGeocodeAccuracy`|Shipping Geocode Accuracy|picklist| |40| | |
|`ShippingLatitude`|Shipping Latitude|double| | |18|15|
|`ShippingLongitude`|Shipping Longitude|double| | |18|15|
|`ShippingPostalCode`|Shipping Postal Code|string| |20| | |
|`ShippingState`|Shipping State|string| |80| | |
|`ShippingStreet`|Shipping Street|textarea| |255| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxTreatmentId`|Tax Treatment ID|reference| |18| | |
|`TotalBilledAmount`|Total Billed Amount|currency| | |18|2|
|`TotalPendingAmount`|Total Pending Amount|currency| | |18|2|

## BillingScheduleGroupHistory

History for tracked fields of BillingScheduleGroup.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingScheduleGroupId`|Billing Schedule Group ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Billing Schedule Group History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## BillingScheduleGroupShare

Sharing for BillingScheduleGroup.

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

