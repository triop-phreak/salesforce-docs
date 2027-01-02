---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68df089af7dd401eacdab991668e0bde423e50a14319a66e98d9aae73cea04e4
title: Return Order DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-returnorderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2aa2f2dbb81ba119b68688fcc9c40217bdbaf4440c620c47776cb1bd46d28d57
products:
  - Data 360
---
# Return Order DMO

## Object Properties

**Object API Name:** `ssot__ReturnOrder__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **CustomerAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **SourceLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **DestinationLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [CurrencyCode](#currencycode)
- [CustomerAccountId](#customeraccountid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DestinationLocationId](#destinationlocationid)
- [ExpectedArrivalDate](#expectedarrivaldate)
- [GrandTotalAmount](#grandtotalamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_CustomerAccountId](#kq_customeraccountid)
- [KQ_DestinationLocationId](#kq_destinationlocationid)
- [KQ_Id](#kq_id)
- [KQ_SalesOrderId](#kq_salesorderid)
- [KQ_SourceLocationId](#kq_sourcelocationid)
- [PackagingInstruction](#packaginginstruction)
- [ReturnAuthorizationNumber](#returnauthorizationnumber)
- [ReturnOrderStatus](#returnorderstatus)
- [ReturnSubmittedDate](#returnsubmitteddate)
- [SalesOrderId](#salesorderid)
- [ShippingInternalCost](#shippinginternalcost)
- [ShippingMethod](#shippingmethod)
- [ShippingTrackingNumber](#shippingtrackingnumber)
- [ShippingWeight](#shippingweight)
- [ShippingWeightUOM](#shippingweightuom)
- [SourceLocationId](#sourcelocationid)
- [StatusCategory](#statuscategory)
- [TotalAmount](#totalamount)
- [TotalDeliveryAdjustAmount](#totaldeliveryadjustamount)
- [TotalDeliveryAdjustAmtWithTax](#totaldeliveryadjustamtwithtax)
- [TotalDeliveryAdjustTaxAmount](#totaldeliveryadjusttaxamount)
- [TotalDeliveryAmount](#totaldeliveryamount)
- [TotalDeliveryAmtWithTax](#totaldeliveryamtwithtax)
- [TotalDeliveryTaxAmount](#totaldeliverytaxamount)
- [TotalFeeAdjustAmount](#totalfeeadjustamount)
- [TotalFeeAdjustAmtWithTax](#totalfeeadjustamtwithtax)
- [TotalFeeAdjustTaxAmount](#totalfeeadjusttaxamount)
- [TotalFeeAmount](#totalfeeamount)
- [TotalFeeAmtWithTax](#totalfeeamtwithtax)
- [TotalFeeTaxAmount](#totalfeetaxamount)
- [TotalProductAdjustAmount](#totalproductadjustamount)
- [TotalProductAdjustAmtWithTax](#totalproductadjustamtwithtax)
- [TotalProductAdjustTaxAmount](#totalproductadjusttaxamount)
- [TotalProductAmount](#totalproductamount)
- [TotalProductAmtWithTax](#totalproductamtwithtax)
- [TotalProductTaxAmount](#totalproducttaxamount)
- [TotalTaxAmount](#totaltaxamount)

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the return order.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### CurrencyCode

- **Field API Name:** `ssot__CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 code identifying the currency used in the transaction or record.

### CustomerAccountId

- **Field API Name:** `ssot__CustomerAccountId__c`
- **Data Type:** TEXT
- **Description:** Required. The account associated with the return order. This is a relationship field. Maximum size is 36 characters.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Notes or context about the return order.

### DestinationLocationId

- **Field API Name:** `DestinationLocationId__c`
- **Data Type:** TEXT
- **Description:** The location where the items are returned.

### ExpectedArrivalDate

- **Field API Name:** `ssot__ExpectedArrivalDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the expected arrival date.

### GrandTotalAmount

- **Field API Name:** `ssot__GrandTotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total, including adjustments and tax, of the products, fees, and delivery charges on the return order. This includes all return order line items associated with the return order. This amount is equal to TotalAmount + TotalTaxAmount.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ReturnOrder record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_CustomerAccountId

- **Field API Name:** `KQ_CustomerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustomerAccountId

### KQ_DestinationLocationId

- **Field API Name:** `KQ_DestinationLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DestinationLocationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### KQ_SourceLocationId

- **Field API Name:** `KQ_SourceLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceLocationId

### PackagingInstruction

- **Field API Name:** `ssot__PackagingInstruction__c`
- **Data Type:** TEXT
- **Description:** Instructions how to pack content overall.

### ReturnAuthorizationNumber

- **Field API Name:** `ssot__ReturnAuthorizationNumber__c`
- **Data Type:** TEXT
- **Description:** Read only. Auto-generated number identifying the return order.

### ReturnOrderStatus

- **Field API Name:** `ssot__ReturnOrderStatus__c`
- **Data Type:** TEXT
- **Description:** Required. The status of the return order. Possible values are: - Draft - Submitted - Approved - Canceled - Closed If return orders are enabled by a Salesforce Order Management license, they must be created with a Status corresponding to the Status CategoryActivated. The default Statuses corresponding to Activated are Submitted and Approved. Maximum size is 36 characters.

### ReturnSubmittedDate

- **Field API Name:** `ssot__ReturnSubmittedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the return submitted date.

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** ID of the order summary associated with the return order. Maximum size is 36 characters.

### ShippingInternalCost

- **Field API Name:** `ssot__ShippingInternalCost__c`
- **Data Type:** DOUBLE
- **Description:** Company internal cost for this shipment.

### ShippingMethod

- **Field API Name:** `ssot__ShippingMethod__c`
- **Data Type:** TEXT
- **Description:** Name. For example, Rush, Overnight, Next Business Day, Pick Up, Standard.

### ShippingTrackingNumber

- **Field API Name:** `ssot__ShippingTrackingNumber__c`
- **Data Type:** TEXT
- **Description:** Tracking Number.

### ShippingWeight

- **Field API Name:** `ssot__ShippingWeight__c`
- **Data Type:** DOUBLE
- **Description:** Weight of shipment including packaging.

### ShippingWeightUOM

- **Field API Name:** `ssot__ShippingWeightUOM__c`
- **Data Type:** DOUBLE
- **Description:** What unit of measure is the weight recorded.

### SourceLocationId

- **Field API Name:** `SourceLocationId__c`
- **Data Type:** TEXT
- **Description:** The location of the items at the start of the return or repair.

### StatusCategory

- **Field API Name:** `ssot__StatusCategory__c`
- **Data Type:** TEXT
- **Description:** Status category of the return order. Processing of the return order depends on this value. Each status category corresponds to one or more statuses.

### TotalAmount

- **Field API Name:** `ssot__TotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Adjusted total, not including tax, of the return order line items, including products, fees, and delivery charges, on the ReturnOrder.

### TotalDeliveryAdjustAmount

- **Field API Name:** `ssot__TotalDeliveryAdjustAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price adjustments applied to the delivery charges on the return order. This value only includes adjustments to return order line items of type code Charge.

### TotalDeliveryAdjustAmtWithTax

- **Field API Name:** `ssot__TotalDeliveryAdjustAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price adjustments applied to the delivery charges on the return order, inclusive of tax. This value only includes adjustments to return order line items of type code Charge. This amount is equal to TotalDeliveryAdjustAmount + TotalDeliveryAdjustTaxAmount.

### TotalDeliveryAdjustTaxAmount

- **Field API Name:** `ssot__TotalDeliveryAdjustTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalDeliveryAdjustAmount.

### TotalDeliveryAmount

- **Field API Name:** `ssot__TotalDeliveryAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total of the delivery charges on the return order. This value only includes return order line items of type code Charge.

### TotalDeliveryAmtWithTax

- **Field API Name:** `ssot__TotalDeliveryAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the delivery charges on the return order, inclusive of tax. This value only includes return order line items of type code Charge. This amount is equal to TotalDeliveryAmount + TotalDeliveryTaxAmount.

### TotalDeliveryTaxAmount

- **Field API Name:** `ssot__TotalDeliveryTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalDeliveryAmount.

### TotalFeeAdjustAmount

- **Field API Name:** `ssot__TotalFeeAdjustAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price adjustments applied to the fees on the return order. This value only includes adjustments to return order line items of type Fee.

### TotalFeeAdjustAmtWithTax

- **Field API Name:** `ssot__TotalFeeAdjustAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price adjustments applied to the fees on the return order, inclusive of tax. This value only includes adjustments to return order line items of type Fee. This amount is equal to TotalFeeAdjustAmount + TotalFeeAdjustTaxAmount.

### TotalFeeAdjustTaxAmount

- **Field API Name:** `ssot__TotalFeeAdjustTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalFeeAdjustAmount.

### TotalFeeAmount

- **Field API Name:** `ssot__TotalFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total of the fees on the return order. This value only includes return order line items of type Fee.

### TotalFeeAmtWithTax

- **Field API Name:** `ssot__TotalFeeAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the fees on the return order, inclusive of tax. This value only includes return order line items of type Fee. This amount is equal to TotalFeeAmount + TotalFeeTaxAmount.

### TotalFeeTaxAmount

- **Field API Name:** `ssot__TotalFeeTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalFeeAmount.

### TotalProductAdjustAmount

- **Field API Name:** `ssot__TotalProductAdjustAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price adjustments applied to the products on the return order. This value only includes adjustments to return order line items of type code Product.

### TotalProductAdjustAmtWithTax

- **Field API Name:** `ssot__TotalProductAdjustAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price adjustments applied to the products on the return order, inclusive of tax. This value only includes adjustments to return order line items of type code Product. This amount is equal to TotalProductAdjustAmount + TotalProductAdjustTaxAmount.

### TotalProductAdjustTaxAmount

- **Field API Name:** `ssot__TotalProductAdjustTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalProductAdjustmentAmount.

### TotalProductAmount

- **Field API Name:** `ssot__TotalProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total of the product charges on the return order. This value only includes return order line items of type code Product.

### TotalProductAmtWithTax

- **Field API Name:** `ssot__TotalProductAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the product charges on the return order, inclusive of tax. This value only includes return order line items of type code Product. This amount is equal to TotalProductAmount + TotalProductTaxAmount.

### TotalProductTaxAmount

- **Field API Name:** `ssot__TotalProductTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalProductAmount.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalAmount.
