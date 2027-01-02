---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca66dd7a54e0dcd6dd7bf1efe786e6bcfc6012a4456fd5829b50978521945a84
title: Fulfillment Order DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fulfillmentorderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b54d64dcd1ae90fca22948e5aa03bda6be33caac0e8ce61bba39b3b40a316157
products:
  - Data 360
---
# Fulfillment Order DMO

## Object Properties

**Object API Name:** `ssot__FulfillmentOrder__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ContactPointAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **FulfilledToPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **ReturnAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **SalesOrderDeliveryGroupId** has a FOREIGNKEY relationship with the [Sales Order Delivery Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdeliverygroupdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [BillToContactId](#billtocontactid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClosedDateTime](#closeddatetime)
- [ContactPointAddressId](#contactpointaddressid)
- [CreatedDate](#createddate)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FufilledToCountryCode](#fufilledtocountrycode)
- [FufilledToGeocodeAccCode](#fufilledtogeocodeacccode)
- [FufilledToLatitudeCode](#fufilledtolatitudecode)
- [FufilledToLongitudeCode](#fufilledtolongitudecode)
- [FulfilledFromLocationId](#fulfilledfromlocationid)
- [FulfilledToEmailAddressId](#fulfilledtoemailaddressid)
- [FulfilledToNm](#fulfilledtonm)
- [FulfilledToPhoneId](#fulfilledtophoneid)
- [FulfilledToText](#fulfilledtotext)
- [FulfillmentOrderNumber](#fulfillmentordernumber)
- [FulfillmentStartDate](#fulfillmentstartdate)
- [FulfillmentStatus](#fulfillmentstatus)
- [FulfillmentStatusCategory](#fulfillmentstatuscategory)
- [FulfillmentType](#fulfillmenttype)
- [FulfillmentTypeCategory](#fulfillmenttypecategory)
- [GrandTotalAmount](#grandtotalamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsReship](#isreship)
- [isSuspended](#issuspended)
- [KQ_AccountId](#kq_accountid)
- [KQ_ContactPointAddressId](#kq_contactpointaddressid)
- [KQ_FulfilledToPhoneId](#kq_fulfilledtophoneid)
- [KQ_Id](#kq_id)
- [KQ_ReturnAddressId](#kq_returnaddressid)
- [KQ_SalesOrderDeliveryGroupId](#kq_salesorderdeliverygroupid)
- [KQ_SalesOrderId](#kq_salesorderid)
- [Name](#name)
- [OrderDeliveryMethod](#orderdeliverymethod)
- [ProcessingTimeInMinutes](#processingtimeinminutes)
- [ReturnAddressId](#returnaddressid)
- [SalesOrderDeliveryGroupId](#salesorderdeliverygroupid)
- [SalesOrderId](#salesorderid)
- [TaxPolicy](#taxpolicy)
- [TotalAdjustmentAmount](#totaladjustmentamount)
- [TotalAdjustmentTaxAmount](#totaladjustmenttaxamount)
- [TotalAdjustmentWithTaxAmount](#totaladjustmentwithtaxamount)
- [TotalAmount](#totalamount)
- [TotalDeliveryAdjAmount](#totaldeliveryadjamount)
- [TotalDeliveryAdjstWithTaxAmount](#totaldeliveryadjstwithtaxamount)
- [TotalDeliveryAdjTaxAmount](#totaldeliveryadjtaxamount)
- [TotalDeliveryAmount](#totaldeliveryamount)
- [TotalDeliveryTaxAmount](#totaldeliverytaxamount)
- [TotalDeliveryWithTaxAmount](#totaldeliverywithtaxamount)
- [TotalItemCount](#totalitemcount)
- [TotalOrderAdjTaxAmount](#totalorderadjtaxamount)
- [TotalProductAmount](#totalproductamount)
- [TotalProductTaxAmount](#totalproducttaxamount)
- [TotalProductWithTaxAmount](#totalproductwithtaxamount)
- [TotalTaxAmount](#totaltaxamount)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Account or Person Account associated with the FulfillmentOrder. It represents the shopper in the storefront.

### BillToContactId

- **Field API Name:** `ssot__BillToContactId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Contact associated with the FulfillmentOrder. It represents the shopper in the storefront when not using person accounts.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClosedDateTime

- **Field API Name:** `ssot__ClosedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the closed date time.

### ContactPointAddressId

- **Field API Name:** `ssot__ContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** Required. This is a One to One (1:1) relationship field. FulfillmentOrders is the relationship name and Contact Point Address is the referenced object. Maximum size is 36 characters.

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

### FufilledToCountryCode

- **Field API Name:** `ssot__FufilledToCountryCode__c`
- **Data Type:** TEXT
- **Description:** A standard code for the recipient address country.

### FufilledToGeocodeAccCode

- **Field API Name:** `ssot__FufilledToGeocodeAccCode__c`
- **Data Type:** DOUBLE
- **Description:** A code that describes how close the actual location is to the Geolocation longitude and latitude code coordinates.

### FufilledToLatitudeCode

- **Field API Name:** `ssot__FufilledToLatitudeCode__c`
- **Data Type:** DOUBLE
- **Description:** Used with FulfilledToLongitude to specify the precise geolocation of the recipient address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### FufilledToLongitudeCode

- **Field API Name:** `ssot__FufilledToLongitudeCode__c`
- **Data Type:** DOUBLE
- **Description:** Used with FulfilledToLatitude to specify the precise geolocation of the recipient address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### FulfilledFromLocationId

- **Field API Name:** `ssot__FulfilledFromLocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FulfilledToEmailAddressId

- **Field API Name:** `ssot__FulfilledToEmailAddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FulfilledToNm

- **Field API Name:** `ssot__FulfilledToNm__c`
- **Data Type:** TEXT
- **Description:** Name on the recipient address.

### FulfilledToPhoneId

- **Field API Name:** `ssot__FulfilledToPhoneId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FulfilledToText

- **Field API Name:** `ssot__FulfilledToText__c`
- **Data Type:** TEXT
- **Description:** Free text to store a message to the order recipient.

### FulfillmentOrderNumber

- **Field API Name:** `ssot__FulfillmentOrderNumber__c`
- **Data Type:** TEXT
- **Description:** ID of the FulfillmentOrder.

### FulfillmentStartDate

- **Field API Name:** `FulfillmentStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the fulfillment process started.

### FulfillmentStatus

- **Field API Name:** `ssot__FulfillmentStatus__c`
- **Data Type:** TEXT
- **Description:** Required. Status of the FulfillmentOrder. Each status corresponds to one status category, shown here in parentheses. You can customize the status picklist to represent your business processes, but the status category picklist is fixed because processing is based on those values. If you customize the status picklist, include at least one status value for each status category. Possible values are: - Allocated (Activated) - Assigned (Fulfilling) - Cancelled (Cancelled) - Draft (Draft) - Fulfilled (Closed) - Pick Complete (Fulfilling) - Pickpack (Fulfilling) - Printed (Fulfilling) - Rejected (Rejected) Maximum size is 36 characters.

### FulfillmentStatusCategory

- **Field API Name:** `ssot__FulfillmentStatusCategory__c`
- **Data Type:** TEXT
- **Description:** Status category of the FulfillmentOrder. Processing of the FulfillmentOrder depends on this value. Each status category corresponds to one or more statuses. Possible values are: - ACTIVATED—Activated - CANCELLED—Cancelled - CLOSED—Closed - DRAFT—Draft - FULFILLING—Fulfilling - REJECTED—Rejected

### FulfillmentType

- **Field API Name:** `ssot__FulfillmentType__c`
- **Data Type:** TEXT
- **Description:** Required. Type of the FulfillmentOrder. Each type corresponds to one type category, shown here in parentheses. You can customize the type picklist to represent your business processes, but the type category picklist is fixed because processing is based on those values. If you customize the type picklist, include at least one type value for each type category. Default values are: - Download (Digital) - Email (Digital) - In Store Pickup (Physical) - Retail Store (Physical) - Supplier (Drop Ship) - Warehouse (Physical) Maximum size is 36 characters.

### FulfillmentTypeCategory

- **Field API Name:** `ssot__FulfillmentTypeCategory__c`
- **Data Type:** TEXT
- **Description:** Type category of the FulfillmentOrder. Processing of the FulfillmentOrder depends on this value. Each type category corresponds to one or more types. Possible values are: - DIGITAL—Digital - DROPSHIP—Drop Ship - PHYSICAL—Physical

### GrandTotalAmount

- **Field API Name:** `ssot__GrandTotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** the Total, including adjustments and tax, of the products, fees, and delivery charges on the FulfillmentOrder. This amount includes all FulfillmentOrderLineItems associated with the FulfillmentOrder. This amount is equal to TotalAmount + TotalTaxAmount.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FulfillmentOrder record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsReship

- **Field API Name:** `ssot__IsReship__c`
- **Data Type:** TEXT
- **Description:** Whether the FulfillmentOrder is for a reshipment. The default value is false.

### isSuspended

- **Field API Name:** `ssot__isSuspended__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is suspended.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ContactPointAddressId

- **Field API Name:** `KQ_ContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointAddressId

### KQ_FulfilledToPhoneId

- **Field API Name:** `KQ_FulfilledToPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfilledToPhoneId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReturnAddressId

- **Field API Name:** `KQ_ReturnAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnAddressId

### KQ_SalesOrderDeliveryGroupId

- **Field API Name:** `KQ_SalesOrderDeliveryGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderDeliveryGroupId

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Title of the Fulfillment Order.

### OrderDeliveryMethod

- **Field API Name:** `ssot__OrderDeliveryMethod__c`
- **Data Type:** TEXT
- **Description:** Method used to deliver the order, such as shipping, pickup, or digital delivery.

### ProcessingTimeInMinutes

- **Field API Name:** `ssot__ProcessingTimeInMinutes__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the processing time in minutes. Do not include currency symbols or commas.

### ReturnAddressId

- **Field API Name:** `ssot__ReturnAddressId__c`
- **Data Type:** TEXT
- **Description:** The site to which a package must beshipped if it must be returned.

### SalesOrderDeliveryGroupId

- **Field API Name:** `ssot__SalesOrderDeliveryGroupId__c`
- **Data Type:** TEXT
- **Description:** The delivery location that was requested during the Sales Order stage of processing.

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the OrderSummary associated with the FulfillmentOrder. This field is a relationship field. Maximum size is 36 characters.

### TaxPolicy

- **Field API Name:** `ssot__TaxPolicy__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tax policy.

### TotalAdjustmentAmount

- **Field API Name:** `ssot__TotalAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Total amount of the price adjustments applied to the products on the FulfillmentOrder. This value only includes adjustments to FulfillmentOrderLineItems of type code Product, not adjustments to delivery charges or fees.

### TotalAdjustmentTaxAmount

- **Field API Name:** `ssot__TotalAdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalAdjustmentAmount.

### TotalAdjustmentWithTaxAmount

- **Field API Name:** `ssot__TotalAdjustmentWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** otal amount of the price adjustments applied to the products on the FulfillmentOrder, inclusive of tax. This value only includes adjustments to FulfillmentOrderLineItems of type code Product. This amount is equal to TotalAdjustmentAmount + TotalAdjustment.

### TotalAmount

- **Field API Name:** `ssot__TotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Adjusted total, not including tax, of the FulfillmentOrderLineItems, including products, fees, and delivery charges, on the FulfillmentOrder.

### TotalDeliveryAdjAmount

- **Field API Name:** `ssot__TotalDeliveryAdjAmount__c`
- **Data Type:** DOUBLE
- **Description:** Σ FulfillmentOrderProduct.TotalProductAdjustmentAmount(ProductId.ProductType == ServiceProduct).

### TotalDeliveryAdjstWithTaxAmount

- **Field API Name:** `ssot__TotalDeliveryAdjstWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price adjustments applied to the delivery charges on the FulfillmentOrder, inclusive of tax. This value only includes adjustments to FulfillmentOrderLineItems of type code Charge. This amount is equal to TotalDeliveryAdjustAmount + Tot.

### TotalDeliveryAdjTaxAmount

- **Field API Name:** `ssot__TotalDeliveryAdjTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Σ FulfillmentOrderProduct.TotalProductTaxAmount(ProductId.ProductType == ServiceProduct).

### TotalDeliveryAmount

- **Field API Name:** `ssot__TotalDeliveryAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Total of the delivery charges on the FulfillmentOrder. This value only includes FulfillmentOrderLineItems of type Delivery Charge.

### TotalDeliveryTaxAmount

- **Field API Name:** `ssot__TotalDeliveryTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Tax on the TotalDeliveryAmount.

### TotalDeliveryWithTaxAmount

- **Field API Name:** `ssot__TotalDeliveryWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the delivery charges on the FulfillmentOrder, inclusive of tax. This value only includes FulfillmentOrderLineItems of type code Charge. This amount is equal to TotalDeliveryAmount + TotalDeliveryTaxAmount.

### TotalItemCount

- **Field API Name:** `ssot__TotalItemCount__c`
- **Data Type:** DOUBLE
- **Description:** Required. Sum of the quantities of the FulfillmentOrderLineItems included in the FulfillmentOrder.

### TotalOrderAdjTaxAmount

- **Field API Name:** `ssot__TotalOrderAdjTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Σ FulfillmentOrderProduct.TotalOrderProductAdjustmentTaxAmount\nThis includes taxes on both regular and distributed adjustments, on both shippable products and on services.

### TotalProductAmount

- **Field API Name:** `ssot__TotalProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Total price of the products on the FulfillmentOrder, excluding order adjustments, delivery charges, and fees. This value only includes FulfillmentOrderLineItems of type code Product.

### TotalProductTaxAmount

- **Field API Name:** `ssot__TotalProductTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Tax on the TotalProductAmount.

### TotalProductWithTaxAmount

- **Field API Name:** `ssot__TotalProductWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total price of the products on the FulfillmentOrder, inclusive of tax. This value only includes FulfillmentOrderLineItems of type code Product. This amount is equal to TotalProductAmount + TotalProductTaxAmount.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Tax on the TotalAmount.
