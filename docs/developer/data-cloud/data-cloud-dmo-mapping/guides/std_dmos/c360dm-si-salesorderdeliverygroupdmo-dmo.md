---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5f87e2ff79d32c3ed1313c7914e631f5b3e46b23c6f90db228c417671f0b338
title: Sales Order Delivery Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesorderdeliverygroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdeliverygroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 361caf9d2f2f2ac79001ec534cb0f71a3811a44abbdca8d5ad01d776dafff4da
products:
  - Data 360
---
# Sales Order Delivery Group DMO

## Object Properties

**Object API Name:** `ssot__SalesOrderDeliveryGroup__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **ContactPointAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **OriginalDeliveryGroupId** has a FOREIGNKEY relationship with the [Sales Order Delivery Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdeliverygroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactPointAddressId](#contactpointaddressid)
- [CreatedDate](#createddate)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryInstructionsText](#deliveryinstructionstext)
- [Description](#description)
- [DesiredDeliveryDate](#desireddeliverydate)
- [GiftMessageText](#giftmessagetext)
- [GrandTotalDeliveryAmount](#grandtotaldeliveryamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsGift](#isgift)
- [KQ_ContactPointAddressId](#kq_contactpointaddressid)
- [KQ_Id](#kq_id)
- [KQ_OriginalDeliveryGroupId](#kq_originaldeliverygroupid)
- [KQ_SalesOrderId](#kq_salesorderid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OrderDeliveryMethod](#orderdeliverymethod)
- [OriginalDeliveryGroupId](#originaldeliverygroupid)
- [PromisedDate](#promiseddate)
- [SalesOrderDeliveryGroupNumber](#salesorderdeliverygroupnumber)
- [SalesOrderDeliveryStatus](#salesorderdeliverystatus)
- [SalesOrderId](#salesorderid)
- [TotalDeliveryAdjustmentAmount](#totaldeliveryadjustmentamount)
- [TotalDeliveryAdjustmentTaxAmount](#totaldeliveryadjustmenttaxamount)
- [TotalDeliveryChargeAmount](#totaldeliverychargeamount)
- [TotalDeliveryChargeTaxAmount](#totaldeliverychargetaxamount)
- [TotalDeliveryTaxAmount](#totaldeliverytaxamount)
- [TotalPriceAmount](#totalpriceamount)
- [TotalProductTaxAmount](#totalproducttaxamount)
- [TotalTaxAmount](#totaltaxamount)
- [TotalUnitPriceAmount](#totalunitpriceamount)
- [TotalWithTaxAdjustmentAmount](#totalwithtaxadjustmentamount)
- [TotalWithTaxDelivChargeAmount](#totalwithtaxdelivchargeamount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactPointAddressId

- **Field API Name:** `ssot__ContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** The ContactPointAddress for the shipping location. This entity stores contact info for the delivery contact, as well as the address.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### CurrencyCode

- **Field API Name:** `ssot__CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 code identifying the currency used in the transaction or record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryInstructionsText

- **Field API Name:** `ssot__DeliveryInstructionsText__c`
- **Data Type:** TEXT
- **Description:** Special instructions for the delivery. Users with the Edit Delivery Information user permission can modify this field. If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field. Maximum size is 255 characters.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Required. Description of the OrderDeliveryGroupSummary. Maximum size is 255 characters.

### DesiredDeliveryDate

- **Field API Name:** `ssot__DesiredDeliveryDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the desired delivery date.

### GiftMessageText

- **Field API Name:** `ssot__GiftMessageText__c`
- **Data Type:** TEXT
- **Description:** Gift message to include. Users with the Edit Delivery Information user permission can modify this field. If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field. Maximum size is 255 characters.

### GrandTotalDeliveryAmount

- **Field API Name:** `ssot__GrandTotalDeliveryAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total, including adjustments and tax, of the delivery charges associated with the OrderDeliveryGroupSummary. This value only includes OrderItemSummaries of type code Charge.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesOrderDeliveryGroup record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsGift

- **Field API Name:** `ssot__IsGift__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the OrderDeliveryGroupSummary represents a gift (true) or not (false). Users with the Edit Delivery Information user permission can modify this field. If the OrderLifeCycleTypef ield on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### KQ_ContactPointAddressId

- **Field API Name:** `KQ_ContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointAddressId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OriginalDeliveryGroupId

- **Field API Name:** `KQ_OriginalDeliveryGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OriginalDeliveryGroupId

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Short name of the Sales Order Delivery Group.

### OrderDeliveryMethod

- **Field API Name:** `ssot__OrderDeliveryMethod__c`
- **Data Type:** TEXT
- **Description:** Method used to deliver the order, such as shipping, pickup, or digital delivery.

### OriginalDeliveryGroupId

- **Field API Name:** `ssot__OriginalDeliveryGroupId__c`
- **Data Type:** TEXT
- **Description:** The original delivery group. This is used in change order scenarios.

### PromisedDate

- **Field API Name:** `ssot__PromisedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the promised date.

### SalesOrderDeliveryGroupNumber

- **Field API Name:** `ssot__SalesOrderDeliveryGroupNumber__c`
- **Data Type:** TEXT
- **Description:** automatically-generated number that identifies the Sales Order Delivery Group.

### SalesOrderDeliveryStatus

- **Field API Name:** `ssot__SalesOrderDeliveryStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the Sales Order Delivery Group.

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the OrderSummary associated with the OrderDeliveryGroupSummary. Maximum size is 36 characters.

### TotalDeliveryAdjustmentAmount

- **Field API Name:** `ssot__TotalDeliveryAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total price adjustments applied to delivery charges associated with the OrderDeliveryGroupSummary. This value only includes adjustments to OrderItemSummaries of type code Charge.

### TotalDeliveryAdjustmentTaxAmount

- **Field API Name:** `ssot__TotalDeliveryAdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Sum of all OrderItem(Type == DeliveryCharge): TotalAdjustmentTaxAmount.

### TotalDeliveryChargeAmount

- **Field API Name:** `ssot__TotalDeliveryChargeAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total, not including adjustments or tax, of the delivery charges associated with the OrderDeliveryGroupSummary.

### TotalDeliveryChargeTaxAmount

- **Field API Name:** `ssot__TotalDeliveryChargeTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalLineAmount.

### TotalDeliveryTaxAmount

- **Field API Name:** `ssot__TotalDeliveryTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalAmount.

### TotalPriceAmount

- **Field API Name:** `ssot__TotalPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. Total, including adjustments but not tax, of the delivery charges associated with the OrderDeliveryGroupSummary. This value only includes adjustments to OrderItemSummaries of type code Charge.

### TotalProductTaxAmount

- **Field API Name:** `ssot__TotalProductTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Sum of all SalesOrderProduct.TotalProductTaxAmount.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Sum of all  SalesOrderProduct.TotalTaxAmount.

### TotalUnitPriceAmount

- **Field API Name:** `ssot__TotalUnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Sum of all  SalesOrderProduct.TotalUnitPriceAmount. Excludes adjustments.

### TotalWithTaxAdjustmentAmount

- **Field API Name:** `ssot__TotalWithTaxAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total with tax adjustment amount for the sales order delivery group.

### TotalWithTaxDelivChargeAmount

- **Field API Name:** `ssot__TotalWithTaxDelivChargeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total with tax deliv charge amount for the sales order delivery group.
