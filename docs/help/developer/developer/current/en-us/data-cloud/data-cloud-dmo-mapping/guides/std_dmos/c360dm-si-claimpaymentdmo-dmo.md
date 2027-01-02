---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7695aa33529a3b1724a7cc3a1b084e9cfb337f812066287ca10b432da5c1fb70
title: Claim Payment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-claimpaymentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimpaymentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 115ab1d7dd6d7ab64a6b60477e43e7c9daa9de38d7d51512e26d9ee30788dc52
products:
  - Data 360
---
# Claim Payment DMO

## Object Properties

**Object API Name:** `ssot__ClaimPayment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AdjustmentReasonId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ClaimId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **PaymentTypeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [AdjustedAmount](#adjustedamount)
- [AdjustmentReasonId](#adjustmentreasonid)
- [CancellationDateTime](#cancellationdatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimId](#claimid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AdjustmentReasonId](#kq_adjustmentreasonid)
- [KQ_ClaimId](#kq_claimid)
- [KQ_Id](#kq_id)
- [KQ_PaymentTypeId](#kq_paymenttypeid)
- [Name](#name)
- [PaymentAmount](#paymentamount)
- [PaymentDateTime](#paymentdatetime)
- [PaymentIdentifier](#paymentidentifier)
- [PaymentTypeId](#paymenttypeid)
- [Status](#status)

### AdjustedAmount

- **Field API Name:** `ssot__AdjustedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Represents any payment adjustment amount.

### AdjustmentReasonId

- **Field API Name:** `ssot__AdjustmentReasonId__c`
- **Data Type:** TEXT
- **Description:** The reason for the payment adjustment. Ex. Prior Overpayment, Prior Payment Reversal.

### CancellationDateTime

- **Field API Name:** `ssot__CancellationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date on which claim payment was canceled.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimId

- **Field API Name:** `ssot__ClaimId__c`
- **Data Type:** TEXT
- **Description:** The ID of the claim associated with this claim payment.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClaimPayment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AdjustmentReasonId

- **Field API Name:** `KQ_AdjustmentReasonId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdjustmentReasonId

### KQ_ClaimId

- **Field API Name:** `KQ_ClaimId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PaymentTypeId

- **Field API Name:** `KQ_PaymentTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the claim payment.

### PaymentAmount

- **Field API Name:** `ssot__PaymentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of the payment.

### PaymentDateTime

- **Field API Name:** `ssot__PaymentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the claim payment was initiated.

### PaymentIdentifier

- **Field API Name:** `ssot__PaymentIdentifier__c`
- **Data Type:** TEXT
- **Description:** Represents a unique identifier for the payment record assigned by the financial transaction system.

### PaymentTypeId

- **Field API Name:** `ssot__PaymentTypeId__c`
- **Data Type:** TEXT
- **Description:** The type of payment. For example, Full, Partial.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The claim payment status. For example, Cancelled, Paid, Pending, Stopped.
