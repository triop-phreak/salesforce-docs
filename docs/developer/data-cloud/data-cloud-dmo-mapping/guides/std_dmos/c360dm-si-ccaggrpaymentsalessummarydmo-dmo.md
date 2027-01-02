---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1305b354812a7433563da32bbddee08a8f01a48a52e589b90ea083b4b51c118b
title: Cc Aggr Payment Sales Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrpaymentsalessummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrpaymentsalessummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3b7b0eb41dd812a35d317f4b115314c6cd5f9239d7c664c9c6cdf8768fb218c
products:
  - Data 360
---
# Cc Aggr Payment Sales Summary DMO

This DMO aggregates payment sales summary data by site, business channel, payment method, and other dimensions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrPaymentSalesSummary_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** SiteId  

## Relationships

- **SiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.
- **BusinessChannelId** has a FOREIGNKEY relationship with the [Cc Dim Business Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimbusinesschanneldmo-dmo.md) `Id` field.
- **PaymentMethodId** has a FOREIGNKEY relationship with the [Cc Dim Payment Method DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimpaymentmethoddmo-dmo.md) `Id` field.


## Fields

- [BusinessChannelId](#businesschannelid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceClassCode](#deviceclasscode)
- [InternalOrganizationId](#internalorganizationid)
- [IsFirstTimeBuyer](#isfirsttimebuyer)
- [IsRegistered](#isregistered)
- [KQ_BusinessChannelId](#kq_businesschannelid)
- [KQ_PaymentMethodId](#kq_paymentmethodid)
- [KQ_SiteId](#kq_siteid)
- [LocaleCode](#localecode)
- [NumberOfOrders](#numberoforders)
- [NumberOfPayments](#numberofpayments)
- [PaymentMethodId](#paymentmethodid)
- [SiteId](#siteid)
- [StandardCaptureAmount](#standardcaptureamount)
- [StandardRefundAmount](#standardrefundamount)
- [StandardTransactionAmount](#standardtransactionamount)
- [SubmitDate](#submitdate)

### BusinessChannelId

- **Field API Name:** `BusinessChannelId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_business_channel.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceClassCode

- **Field API Name:** `DeviceClassCode__c`
- **Data Type:** TEXT
- **Description:** Code for the device classification.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsFirstTimeBuyer

- **Field API Name:** `IsFirstTimeBuyer__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the customer was a first-time buyer.

### IsRegistered

- **Field API Name:** `IsRegistered__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the customer was registered.

### KQ_BusinessChannelId

- **Field API Name:** `KQ_BusinessChannelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessChannelId

### KQ_PaymentMethodId

- **Field API Name:** `KQ_PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentMethodId

### KQ_SiteId

- **Field API Name:** `KQ_SiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteId

### LocaleCode

- **Field API Name:** `LocaleCode__c`
- **Data Type:** TEXT
- **Description:** Abbreviated locale code.

### NumberOfOrders

- **Field API Name:** `NumberOfOrders__c`
- **Data Type:** DOUBLE
- **Description:** Total number of orders associated with payments.

### NumberOfPayments

- **Field API Name:** `NumberOfPayments__c`
- **Data Type:** DOUBLE
- **Description:** Total number of payments.

### PaymentMethodId

- **Field API Name:** `PaymentMethodId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_payment_method.

### SiteId

- **Field API Name:** `SiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site.

### StandardCaptureAmount

- **Field API Name:** `StandardCaptureAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total captured amount in standard currency.

### StandardRefundAmount

- **Field API Name:** `StandardRefundAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total refunded amount in standard currency.

### StandardTransactionAmount

- **Field API Name:** `StandardTransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total transaction amount in standard currency.

### SubmitDate

- **Field API Name:** `SubmitDate__c`
- **Data Type:** DATEONLY
- **Description:** Date of the sales submission.
