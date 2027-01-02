---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e79804443edd55736660294e992699b434c9ff9b2c606cda58c4baa1daf554a2
title: Payment Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paymentrequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentrequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69043e2044700417402c753360e28446bae4e809f62e4af75ef8ae1e74944e88
products:
  - Data 360
---
# Payment Request DMO

## Object Properties

**Object API Name:** `ssot__PaymentRequest__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ServiceProviderId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **RemittanceRecipientId** has a FOREIGNKEY relationship with the [Insurance Policy Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicyparticipantdmo-dmo.md) `Id` field.
- **ServiceProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ServiceProviderId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **FacilityId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ClaimId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **FacilityId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **FacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **RemittanceRecipientId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **InsurancePolicyId** has a FOREIGNKEY relationship with the [Insurance Policy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicydmo-dmo.md) `Id` field.
- **ServiceRecipientId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ServiceRecipientId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **SubmittingAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ServiceRecipientId** has a FOREIGNKEY relationship with the [Insurance Policy Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicyparticipantdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimId](#claimid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DueDate](#duedate)
- [EndDateTime](#enddatetime)
- [FacilityId](#facilityid)
- [FacilityObject](#facilityobject)
- [Id](#id)
- [InsurancePolicyId](#insurancepolicyid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClaimId](#kq_claimid)
- [KQ_FacilityId](#kq_facilityid)
- [KQ_Id](#kq_id)
- [KQ_InsurancePolicyId](#kq_insurancepolicyid)
- [KQ_RemittanceRecipientId](#kq_remittancerecipientid)
- [KQ_ServiceProviderId](#kq_serviceproviderid)
- [KQ_ServiceRecipientId](#kq_servicerecipientid)
- [KQ_SubmittingAccountId](#kq_submittingaccountid)
- [Name](#name)
- [PaymentRequestReceivedMethod](#paymentrequestreceivedmethod)
- [PaymentRequestStatus](#paymentrequeststatus)
- [PaymentRequestSubmissionType](#paymentrequestsubmissiontype)
- [ReceivedDate](#receiveddate)
- [ReferenceNumberText](#referencenumbertext)
- [RemittanceRecipientId](#remittancerecipientid)
- [RemittanceRecipientObject](#remittancerecipientobject)
- [ServiceProviderId](#serviceproviderid)
- [ServiceProviderObject](#serviceproviderobject)
- [ServiceRecipientId](#servicerecipientid)
- [ServiceRecipientObject](#servicerecipientobject)
- [StartDateTime](#startdatetime)
- [SubmittedDate](#submitteddate)
- [SubmittingAccountId](#submittingaccountid)
- [TotalAdjustmentAmount](#totaladjustmentamount)
- [TotalRequestedAmount](#totalrequestedamount)
- [TotalServiceAmount](#totalserviceamount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimId

- **Field API Name:** `ssot__ClaimId__c`
- **Data Type:** TEXT
- **Description:** The claim associated with the payment request.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DueDate

- **Field API Name:** `ssot__DueDate__c`
- **Data Type:** DATETIME
- **Description:** The due date of the payment request.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** he end date of services represented in the payment request.

### FacilityId

- **Field API Name:** `ssot__FacilityId__c`
- **Data Type:** TEXT
- **Description:** The facility associated with the payment request.

### FacilityObject

- **Field API Name:** `ssot__FacilityObject__c`
- **Data Type:** TEXT
- **Description:** Name of the referenced object which acts as a facility. For example, Account;Location;HealthcareFacility.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PaymentRequest record. Maximum size is 15 characters.

### InsurancePolicyId

- **Field API Name:** `ssot__InsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** The insurance policy associated with the payment request.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClaimId

- **Field API Name:** `KQ_ClaimId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimId

### KQ_FacilityId

- **Field API Name:** `KQ_FacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FacilityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InsurancePolicyId

- **Field API Name:** `KQ_InsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InsurancePolicyId

### KQ_RemittanceRecipientId

- **Field API Name:** `KQ_RemittanceRecipientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RemittanceRecipientId

### KQ_ServiceProviderId

- **Field API Name:** `KQ_ServiceProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceProviderId

### KQ_ServiceRecipientId

- **Field API Name:** `KQ_ServiceRecipientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceRecipientId

### KQ_SubmittingAccountId

- **Field API Name:** `KQ_SubmittingAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubmittingAccountId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this PaymentRequest record. Maximum size is 255 characters.

### PaymentRequestReceivedMethod

- **Field API Name:** `ssot__PaymentRequestReceivedMethod__c`
- **Data Type:** TEXT
- **Description:** The method in which the payment request was received. Possible values include: Electronic Submission, Paper Mail.

### PaymentRequestStatus

- **Field API Name:** `ssot__PaymentRequestStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the payment request. Possible values include: Received, Paid.

### PaymentRequestSubmissionType

- **Field API Name:** `ssot__PaymentRequestSubmissionType__c`
- **Data Type:** TEXT
- **Description:** Type of payment request submission, such as an invoice from a service provider. Possible values include: Invoice, Online Submission.

### ReceivedDate

- **Field API Name:** `ssot__ReceivedDate__c`
- **Data Type:** DATETIME
- **Description:** The date on which the recipient received the payment request.

### ReferenceNumberText

- **Field API Name:** `ssot__ReferenceNumberText__c`
- **Data Type:** TEXT
- **Description:** External unique identifier from the submitting party, such as an invoice number.

### RemittanceRecipientId

- **Field API Name:** `ssot__RemittanceRecipientId__c`
- **Data Type:** TEXT
- **Description:** The account which receives the remittance payment for the services.

### RemittanceRecipientObject

- **Field API Name:** `ssot__RemittanceRecipientObject__c`
- **Data Type:** TEXT
- **Description:** Name of the referenced object which acts as a remittance recipient. For example, Account;InsurancePolicyParticipant.

### ServiceProviderId

- **Field API Name:** `ssot__ServiceProviderId__c`
- **Data Type:** TEXT
- **Description:** The service provider associated with the payment request.

### ServiceProviderObject

- **Field API Name:** `ssot__ServiceProviderObject__c`
- **Data Type:** TEXT
- **Description:** Name of the referenced object which acts as a service provider. For example, Account;AccountContact;HealthcareProvider.

### ServiceRecipientId

- **Field API Name:** `ssot__ServiceRecipientId__c`
- **Data Type:** TEXT
- **Description:** The account that receives the services in the payment request.

### ServiceRecipientObject

- **Field API Name:** `ssot__ServiceRecipientObject__c`
- **Data Type:** TEXT
- **Description:** Name of the referenced object which acts as a service recipient. For example, Account;AccountContact;InsurancePolicyParticipant.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date of services represented in the payment request.

### SubmittedDate

- **Field API Name:** `ssot__SubmittedDate__c`
- **Data Type:** DATETIME
- **Description:** The date on which the service provider submitted the payment request.

### SubmittingAccountId

- **Field API Name:** `ssot__SubmittingAccountId__c`
- **Data Type:** TEXT
- **Description:** The billing account that submits the payment to the service recipient.

### TotalAdjustmentAmount

- **Field API Name:** `ssot__TotalAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount that's  adjusted, such as the collection of a copay onsite.

### TotalRequestedAmount

- **Field API Name:** `ssot__TotalRequestedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount requested for reimbursement.

### TotalServiceAmount

- **Field API Name:** `ssot__TotalServiceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the services, such as the total services billed.
