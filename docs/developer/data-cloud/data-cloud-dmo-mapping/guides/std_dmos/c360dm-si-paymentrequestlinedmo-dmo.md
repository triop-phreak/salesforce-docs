---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c2b15d95c25916694ac02d586e46de0828388364162857b2e7e74ff6e1f30bc
title: Payment Request Line DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paymentrequestlinedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentrequestlinedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7895711730a05147c944ad0d9daa269e12be80161c512f798aef05d803f96514
products:
  - Data 360
---
# Payment Request Line DMO

## Object Properties

**Object API Name:** `ssot__PaymentRequestLine__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PaymentRequestId** has a FOREIGNKEY relationship with the [Payment Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentrequestdmo-dmo.md) `Id` field.
- **FacilityId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **ServiceCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **QuantityUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ServiceProviderId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ServiceCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ServiceProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ServiceProviderId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ClaimItem** has a FOREIGNKEY relationship with the [Claim Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimitemdmo-dmo.md) `Id` field.
- **DiagnosticCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **DiagnosticCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **FacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **FacilityId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AdjustmentAmount](#adjustmentamount)
- [AdjustmentReasonText](#adjustmentreasontext)
- [BenefitName](#benefitname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimItem](#claimitem)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiagnosticCodeId](#diagnosticcodeid)
- [DiagnosticCodeObject](#diagnosticcodeobject)
- [EndDateTime](#enddatetime)
- [FacilityId](#facilityid)
- [FacilityObject](#facilityobject)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClaimItem](#kq_claimitem)
- [KQ_DiagnosticCodeId](#kq_diagnosticcodeid)
- [KQ_FacilityId](#kq_facilityid)
- [KQ_Id](#kq_id)
- [KQ_PaymentRequestId](#kq_paymentrequestid)
- [KQ_QuantityUnitOfMeasureId](#kq_quantityunitofmeasureid)
- [KQ_ServiceCodeId](#kq_servicecodeid)
- [KQ_ServiceProviderId](#kq_serviceproviderid)
- [Name](#name)
- [PaymentRequestId](#paymentrequestid)
- [PaymentRequestLineServiceType](#paymentrequestlineservicetype)
- [PaymentRequestLineStatus](#paymentrequestlinestatus)
- [Quantity](#quantity)
- [QuantityUnitOfMeasureId](#quantityunitofmeasureid)
- [RequestedAmount](#requestedamount)
- [ServiceAmount](#serviceamount)
- [ServiceCodeId](#servicecodeid)
- [ServiceCodeObject](#servicecodeobject)
- [ServiceProviderId](#serviceproviderid)
- [ServiceProviderObject](#serviceproviderobject)
- [StartDateTime](#startdatetime)
- [UnitPriceAmount](#unitpriceamount)

### AdjustmentAmount

- **Field API Name:** `ssot__AdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Adjustment amount for reasons such as copay, deductible, and coinsurance.

### AdjustmentReasonText

- **Field API Name:** `ssot__AdjustmentReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason for adjustment. Possible values include: Copay, Coinsurance, Deductible.

### BenefitName

- **Field API Name:** `ssot__BenefitName__c`
- **Data Type:** TEXT
- **Description:** The name of benefit associated with the payment request line, such as Physical Therapy or Ambulance Transportation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimItem

- **Field API Name:** `ssot__ClaimItem__c`
- **Data Type:** TEXT
- **Description:** The claim item associated with the payment request line.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiagnosticCodeId

- **Field API Name:** `ssot__DiagnosticCodeId__c`
- **Data Type:** TEXT
- **Description:** The diagnostic code associated with the payment request line.

### DiagnosticCodeObject

- **Field API Name:** `ssot__DiagnosticCodeObject__c`
- **Data Type:** TEXT
- **Description:** Name of the referenced objects which stores the Diagnostic code. For example, Codeset, CodesetBundle.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date of services represented in the payment request line.

### FacilityId

- **Field API Name:** `ssot__FacilityId__c`
- **Data Type:** TEXT
- **Description:** The facility associated with the payment request line.

### FacilityObject

- **Field API Name:** `ssot__FacilityObject__c`
- **Data Type:** TEXT
- **Description:** Name of the referenced object which acts as a facility. For example, Account;Location;HealthcareFacility.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PaymentRequestLine record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClaimItem

- **Field API Name:** `KQ_ClaimItem__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimItem

### KQ_DiagnosticCodeId

- **Field API Name:** `KQ_DiagnosticCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosticCodeId

### KQ_FacilityId

- **Field API Name:** `KQ_FacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FacilityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PaymentRequestId

- **Field API Name:** `KQ_PaymentRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentRequestId

### KQ_QuantityUnitOfMeasureId

- **Field API Name:** `KQ_QuantityUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for QuantityUnitOfMeasureId

### KQ_ServiceCodeId

- **Field API Name:** `KQ_ServiceCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceCodeId

### KQ_ServiceProviderId

- **Field API Name:** `KQ_ServiceProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceProviderId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the payment request line.

### PaymentRequestId

- **Field API Name:** `ssot__PaymentRequestId__c`
- **Data Type:** TEXT
- **Description:** The payment request associated with the payment request line.

### PaymentRequestLineServiceType

- **Field API Name:** `ssot__PaymentRequestLineServiceType__c`
- **Data Type:** TEXT
- **Description:** Type of requested service. Possible values include: Procedure, Medication, Device, Repairs.

### PaymentRequestLineStatus

- **Field API Name:** `ssot__PaymentRequestLineStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the payment request line. Possible values include: Received, Paid, Partially Paid.

### Quantity

- **Field API Name:** `ssot__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** Number of units the payment request line represents, such as number of days in hospital.

### QuantityUnitOfMeasureId

- **Field API Name:** `ssot__QuantityUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Unit of measure for the quantity field. Possible values include: Days, Nights, Visits.

### RequestedAmount

- **Field API Name:** `ssot__RequestedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount that the requestor is seeking for payment, which is the service amount minus the adjustment amount.

### ServiceAmount

- **Field API Name:** `ssot__ServiceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total service amount for the payment request line before adjustments.

### ServiceCodeId

- **Field API Name:** `ssot__ServiceCodeId__c`
- **Data Type:** TEXT
- **Description:** The service code associated with the payment request line.

### ServiceCodeObject

- **Field API Name:** `ssot__ServiceCodeObject__c`
- **Data Type:** TEXT
- **Description:** Name of the referenced objects which stores the service code. For example, Codeset, CodesetBundle.

### ServiceProviderId

- **Field API Name:** `ssot__ServiceProviderId__c`
- **Data Type:** TEXT
- **Description:** The service provider associated with the payment request line.

### ServiceProviderObject

- **Field API Name:** `ssot__ServiceProviderObject__c`
- **Data Type:** TEXT
- **Description:** Name of the referenced object which acts as a service provider. For example, Account;AccountContact;HealthcareProvider.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date of services represented in the payment request line.

### UnitPriceAmount

- **Field API Name:** `ssot__UnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Unit Price for the quantity and quantity unit of measure.
