---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9019e57d54dbeb34be71001bc8be1bdfa9eb74ad93ba2337b7a8b2e08893e77
title: Return Order Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-returnorderproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc44471a4d2a5826a021d5999f706752287bbc49da5e51a8ac243654e45b317d
products:
  - Data 360
---
# Return Order Product DMO

## Object Properties

**Object API Name:** `ssot__ReturnOrderProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ReturnOrderId** has a FOREIGNKEY relationship with the [Return Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [CurrencyCode](#currencycode)
- [CustomerComment](#customercomment)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [GrandTotalAmount](#grandtotalamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [KQ_ReturnOrderId](#kq_returnorderid)
- [ProductId](#productid)
- [ProductReturnRequiredFlag](#productreturnrequiredflag)
- [ProofPurchaseType](#proofpurchasetype)
- [ProofPurchaseTypeReferenceNumber](#proofpurchasetypereferencenumber)
- [RepaymentAmount](#repaymentamount)
- [ReturnedQuantityCount](#returnedquantitycount)
- [ReturnedQuantityUOM](#returnedquantityuom)
- [ReturnOrderId](#returnorderid)
- [ReturnOrderProductNumber](#returnorderproductnumber)
- [ReturnOrderProductType](#returnorderproducttype)
- [ReturnReasonCode](#returnreasoncode)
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

### CustomerComment

- **Field API Name:** `ssot__CustomerComment__c`
- **Data Type:** TEXT
- **Description:** Comment from person submitting the order line.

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
- **Description:** Notes or context about the return order line item. Maximum size is 255 characters.

### GrandTotalAmount

- **Field API Name:** `ssot__GrandTotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total, including adjustments and tax, of the products and delivery charges on the return order. This includes all return order line items associated with the return order. This amount is equal to TotalAmount + TotalTaxAmount.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ReturnOrderProduct record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ReturnOrderId

- **Field API Name:** `KQ_ReturnOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnOrderId

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The status of the product service campaign item: New, In Progress, On Hold, Completed, Cannot Complete, Closed,  Canceled.

### ProductReturnRequiredFlag

- **Field API Name:** `ssot__ProductReturnRequiredFlag__c`
- **Data Type:** TEXT
- **Description:** Must item be returned or not before compensation can be made.

### ProofPurchaseType

- **Field API Name:** `ssot__ProofPurchaseType__c`
- **Data Type:** TEXT
- **Description:** Who is proof of purchase captured. For example,

### ProofPurchaseTypeReferenceNumber

- **Field API Name:** `ssot__ProofPurchaseTypeReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** Number to validate authorization exist for the line item.

### RepaymentAmount

- **Field API Name:** `ssot__RepaymentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total, including adjustments and tax, of the return order line item. This is a calculated field.

### ReturnedQuantityCount

- **Field API Name:** `ssot__ReturnedQuantityCount__c`
- **Data Type:** DOUBLE
- **Description:** Required. The quantity of items being returned. If multiple types of products are being returned, track each product in a different return order line item.

### ReturnedQuantityUOM

- **Field API Name:** `ssot__ReturnedQuantityUOM__c`
- **Data Type:** TEXT
- **Description:** Units of the returned items, such as kilograms or liters. Quantity Unit of Measure picklist values are inherited from the Quantity Unit of Measure field on products.

### ReturnOrderId

- **Field API Name:** `ssot__ReturnOrderId__c`
- **Data Type:** TEXT
- **Description:** Required. The return order that the return order line item belongs to. This is a relationship field. Maximum size is 36 characters.

### ReturnOrderProductNumber

- **Field API Name:** `ssot__ReturnOrderProductNumber__c`
- **Data Type:** TEXT
- **Description:** Read only. Auto-generated number that identifies the return order line item.

### ReturnOrderProductType

- **Field API Name:** `ssot__ReturnOrderProductType__c`
- **Data Type:** TEXT
- **Description:** Type of the return order Product. Expected values: Product, Fee, Delivery Charge.

### ReturnReasonCode

- **Field API Name:** `ssot__ReturnReasonCode__c`
- **Data Type:** TEXT
- **Description:** The reason the items are being returned. Possible values are: - Damaged - Defective - Duplicate Order - Wrong Item - Wrong Quantity - Not Satisfied - Outdated - Other The default value is Damaged.

### TotalAmount

- **Field API Name:** `ssot__TotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total, including adjustments but not tax, the return order line items, including products and delivery charges, on the ReturnOrder.  This amount is equal to UnitPrice times Quantity. This is a calculated field.

### TotalDeliveryAdjustAmount

- **Field API Name:** `ssot__TotalDeliveryAdjustAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price adjustments applied to the delivery charges on the return order. This value only includes adjustments to return order line items of type code Charge. This is a calculated field.

### TotalDeliveryAdjustAmtWithTax

- **Field API Name:** `ssot__TotalDeliveryAdjustAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price adjustments applied to the delivery charges on the return order, inclusive of tax.This amount is equal to TotalDeliveryAdjustAmount plus TotalDeliveryAdjustTaxAmount. This is a calculated field.

### TotalDeliveryAdjustTaxAmount

- **Field API Name:** `ssot__TotalDeliveryAdjustTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalDeliveryAdjustmentAmount. This is a calculated field.

### TotalDeliveryAmount

- **Field API Name:** `ssot__TotalDeliveryAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total of the delivery charges on the return order. This value only includes return order line items of type code Charge. This is a calculated field.

### TotalDeliveryAmtWithTax

- **Field API Name:** `ssot__TotalDeliveryAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the delivery charges on the return order, inclusive of tax. This value only includes return order line items of type code Charge. This amount is equal to TotalDeliveryAmount + TotalDeliveryTaxAmount. This is a calculated field.

### TotalDeliveryTaxAmount

- **Field API Name:** `ssot__TotalDeliveryTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalDeliveryAmount. This is a calculated field.

### TotalFeeAdjustAmount

- **Field API Name:** `ssot__TotalFeeAdjustAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total fee adjustment amount for the return order product.

### TotalFeeAdjustAmtWithTax

- **Field API Name:** `ssot__TotalFeeAdjustAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** The total fee adjustment amount with tax for the return order product.

### TotalFeeAdjustTaxAmount

- **Field API Name:** `ssot__TotalFeeAdjustTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total fee adjustment tax amount for the return order product.

### TotalFeeAmount

- **Field API Name:** `ssot__TotalFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total fee amount for the return order product.

### TotalFeeAmtWithTax

- **Field API Name:** `ssot__TotalFeeAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** The total fee amount with tax for the return order product.

### TotalFeeTaxAmount

- **Field API Name:** `ssot__TotalFeeTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total fee tax amount for the return order product.

### TotalProductAdjustAmount

- **Field API Name:** `ssot__TotalProductAdjustAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total of all price adjustments applied to the return order line item. This is a calculated field.

### TotalProductAdjustAmtWithTax

- **Field API Name:** `ssot__TotalProductAdjustAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price adjustments applied to the return order line item, inclusive of tax. This amount is equal to TotalAdjustmentAmount plus TotalAdjustmentTaxAmount. This is a calculated field.

### TotalProductAdjustTaxAmount

- **Field API Name:** `ssot__TotalProductAdjustTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalAdjustmentAmount. This is a calculated field.

### TotalProductAmount

- **Field API Name:** `ssot__TotalProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total, not including adjustments or tax, of the return order line item.

### TotalProductAmtWithTax

- **Field API Name:** `ssot__TotalProductAmtWithTax__c`
- **Data Type:** DOUBLE
- **Description:** Total price of the return order line item, inclusive of tax. This amount is equal to TotalLineAmount + TotalLineTaxAmount. This is a calculated field.

### TotalProductTaxAmount

- **Field API Name:** `ssot__TotalProductTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalLineAmount. This is a calculated field.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalAmount. This is a calculated field.
