---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 578f360aaebe2591426a0cd2785fd997eca26a088cddb707a685cfca68879df5
title: Benefit Disbursement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitdisbursementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c95251b6e2bb940561d7b16ee8972819efea09c8c462eace08631f8c827314af
products:
  - Data 360
---
# Benefit Disbursement DMO

## Object Properties

**Object API Name:** `ssot__BenefitDisbursement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **RecipientId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RecipientId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **BenefitAssignmentId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.
- **ProgramEnrollmentId** has a FOREIGNKEY relationship with the [Program Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.md) `Id` field.
- **BenefitSessionId** has a FOREIGNKEY relationship with the [Benefit Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitsessiondmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **BenefitPaymentPeriodId** has a FOREIGNKEY relationship with the [Benefit Disbursement Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementperioddmo-dmo.md) `Id` field.


## Fields

- [ActualCompletionDateTime](#actualcompletiondatetime)
- [ApprovalStatus](#approvalstatus)
- [BenefitAssignmentId](#benefitassignmentid)
- [BenefitDisbursementRecipientType](#benefitdisbursementrecipienttype)
- [BenefitPaymentPeriodId](#benefitpaymentperiodid)
- [BenefitSessionId](#benefitsessionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisbursedAmount](#disbursedamount)
- [DisbursedQuantity](#disbursedquantity)
- [DisbursementMethod](#disbursementmethod)
- [DisbursementNumber](#disbursementnumber)
- [DisbursementStatus](#disbursementstatus)
- [DisbursementStatusCategory](#disbursementstatuscategory)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitAssignmentId](#kq_benefitassignmentid)
- [KQ_BenefitPaymentPeriodId](#kq_benefitpaymentperiodid)
- [KQ_BenefitSessionId](#kq_benefitsessionid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ProgramEnrollmentId](#kq_programenrollmentid)
- [KQ_RecipientId](#kq_recipientid)
- [KQ_UnitOfMeasureId](#kq_unitofmeasureid)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [PaymentStatus](#paymentstatus)
- [PayoutAmt](#payoutamt)
- [ProgramEnrollmentId](#programenrollmentid)
- [RecipientCount](#recipientcount)
- [RecipientId](#recipientid)
- [ScheduledDate](#scheduleddate)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [StartDateTime](#startdatetime)
- [Type](#type)
- [UnitOfMeasureId](#unitofmeasureid)

### ActualCompletionDateTime

- **Field API Name:** `ssot__ActualCompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the benefit disbursement was completed.

### ApprovalStatus

- **Field API Name:** `ssot__ApprovalStatus__c`
- **Data Type:** TEXT
- **Description:** The disbursement status of the benefit.

### BenefitAssignmentId

- **Field API Name:** `ssot__BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** The benefit assignment that's associated with the disbursement.

### BenefitDisbursementRecipientType

- **Field API Name:** `ssot__BenefitDisbursementRecipientType__c`
- **Data Type:** TEXT
- **Description:** The recipient type of the benefit that's disbursed.

### BenefitPaymentPeriodId

- **Field API Name:** `BenefitPaymentPeriodId__c`
- **Data Type:** TEXT
- **Description:** The reference to the benefit disbursement period that's associated with the benefit disbursement.

### BenefitSessionId

- **Field API Name:** `ssot__BenefitSessionId__c`
- **Data Type:** TEXT
- **Description:** The benefit session that's associated with the benefit disbursement.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** The description about the benefit that's disbursed.

### DisbursedAmount

- **Field API Name:** `DisbursedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The amount that was disbursed to the student after any fees were deducted.

### DisbursedQuantity

- **Field API Name:** `ssot__DisbursedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of the benefit that's disbursed.

### DisbursementMethod

- **Field API Name:** `DisbursementMethod__c`
- **Data Type:** TEXT
- **Description:** Specifies the method for benefit disbursement.

### DisbursementNumber

- **Field API Name:** `DisbursementNumber__c`
- **Data Type:** TEXT
- **Description:** The numerical identifier for the installment of a total award.

### DisbursementStatus

- **Field API Name:** `ssot__DisbursementStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the benefit disbursement.

### DisbursementStatusCategory

- **Field API Name:** `DisbursementStatusCategory__c`
- **Data Type:** TEXT
- **Description:** The main category the Disbursement Status is associated with, e.g. Paid, Scheduled.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date of the benefit disbursement.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BenefitDisbursement record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The reference to the individual learner that's associated with the benefit disbursement.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitAssignmentId

- **Field API Name:** `KQ_BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitAssignmentId

### KQ_BenefitPaymentPeriodId

- **Field API Name:** `KQ_BenefitPaymentPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitPaymentPeriodId

### KQ_BenefitSessionId

- **Field API Name:** `KQ_BenefitSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitSessionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ProgramEnrollmentId

- **Field API Name:** `KQ_ProgramEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramEnrollmentId

### KQ_RecipientId

- **Field API Name:** `KQ_RecipientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecipientId

### KQ_UnitOfMeasureId

- **Field API Name:** `KQ_UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UnitOfMeasureId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The unique, auto-numbered name of the benefit disbursement.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Reference to the object that owns this record.

### PaymentStatus

- **Field API Name:** `PaymentStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the disbursement payment.

### PayoutAmt

- **Field API Name:** `PayoutAmt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the payout amt. Do not include currency symbols or commas.

### ProgramEnrollmentId

- **Field API Name:** `ssot__ProgramEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** The program enrollment record that's associated with the benefit disbursement.

### RecipientCount

- **Field API Name:** `ssot__RecipientCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of recipients who recieved the benefit.

### RecipientId

- **Field API Name:** `ssot__RecipientId__c`
- **Data Type:** TEXT
- **Description:** The participant who recieves the benefit.

### ScheduledDate

- **Field API Name:** `ScheduledDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the benefit disbursement is scheduled for.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The code used to identify the origin of the benefit disbursement.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date of the benefit disbursement.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of the benefit disbursement.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the unit of measure that's used to calculate the benefit type.
