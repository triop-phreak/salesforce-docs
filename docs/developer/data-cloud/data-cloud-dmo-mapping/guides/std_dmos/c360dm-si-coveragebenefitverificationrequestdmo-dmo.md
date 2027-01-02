---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43712d2a658236150d171556fa5c137ec18abab46344a71b53a9967a31f85593
title: Coverage Benefit Verification Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-coveragebenefitverificationrequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coveragebenefitverificationrequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9793ee65fbc4bbe3c7cef730813fa37a9b4f6662b346d5b53c49ef989aedd8b
products:
  - Data 360
---
# Coverage Benefit Verification Request DMO

## Object Properties

**Object API Name:** `ssot__CoverageBenefitVerificationRequest__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MemberPlanId** has a FOREIGNKEY relationship with the [Member Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-memberplandmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **RequestedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OriginalPrescriptionId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.
- **HealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **EnteredById** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **EnteredById** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AuthorizedPrescriptionId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.
- **PrescriberId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **PayerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PriorityCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [AuthorizedPrescriptionId](#authorizedprescriptionid)
- [AuthorizedPrescriptionObject](#authorizedprescriptionobject)
- [BenefitCategoryCode](#benefitcategorycode)
- [BillablePeriodEndDateTime](#billableperiodenddatetime)
- [BillablePeriodStartDateTime](#billableperiodstartdatetime)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CoverageBenefitId](#coveragebenefitid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnteredById](#enteredbyid)
- [EnteredByObject](#enteredbyobject)
- [HealthcareProviderId](#healthcareproviderid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AuthorizedPrescriptionId](#kq_authorizedprescriptionid)
- [KQ_CaseId](#kq_caseid)
- [KQ_EnteredById](#kq_enteredbyid)
- [KQ_HealthcareProviderId](#kq_healthcareproviderid)
- [KQ_Id](#kq_id)
- [KQ_MemberPlanId](#kq_memberplanid)
- [KQ_OriginalPrescriptionId](#kq_originalprescriptionid)
- [KQ_PayerId](#kq_payerid)
- [KQ_PrescriberId](#kq_prescriberid)
- [KQ_PriorityCodeId](#kq_prioritycodeid)
- [KQ_RequestedById](#kq_requestedbyid)
- [MemberPlanId](#memberplanid)
- [Name](#name)
- [OriginalPrescriptionId](#originalprescriptionid)
- [OriginalPrescriptionObject](#originalprescriptionobject)
- [PayerId](#payerid)
- [PrescriberId](#prescriberid)
- [PriorityCodeId](#prioritycodeid)
- [RequestDate](#requestdate)
- [RequestedById](#requestedbyid)
- [StatusReasonCode](#statusreasoncode)
- [VerificationStatus](#verificationstatus)

### AuthorizedPrescriptionId

- **Field API Name:** `ssot__AuthorizedPrescriptionId__c`
- **Data Type:** TEXT
- **Description:** The authorized prescription associated with the care benefit verify request.

### AuthorizedPrescriptionObject

- **Field API Name:** `ssot__AuthorizedPrescriptionObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Authorized Prescription field record.

### BenefitCategoryCode

- **Field API Name:** `ssot__BenefitCategoryCode__c`
- **Data Type:** TEXT
- **Description:** The benefit category code associated with the care benefit verify request.

### BillablePeriodEndDateTime

- **Field API Name:** `ssot__BillablePeriodEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when billable period ended.

### BillablePeriodStartDateTime

- **Field API Name:** `ssot__BillablePeriodStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when billable period started.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** Any recorded issue, for example: laptop connectivity problem.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CoverageBenefitId

- **Field API Name:** `ssot__CoverageBenefitId__c`
- **Data Type:** TEXT
- **Description:** Identifies the set of services covered by the insurance plan.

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

### EnteredById

- **Field API Name:** `ssot__EnteredById__c`
- **Data Type:** TEXT
- **Description:** The requester associated with the care benefit verify request.

### EnteredByObject

- **Field API Name:** `ssot__EnteredByObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the requester field record.

### HealthcareProviderId

- **Field API Name:** `ssot__HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** The provider of the care benefit verify request.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CoverageBenefitVerificationRequest record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AuthorizedPrescriptionId

- **Field API Name:** `KQ_AuthorizedPrescriptionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthorizedPrescriptionId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_EnteredById

- **Field API Name:** `KQ_EnteredById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnteredById

### KQ_HealthcareProviderId

- **Field API Name:** `KQ_HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MemberPlanId

- **Field API Name:** `KQ_MemberPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberPlanId

### KQ_OriginalPrescriptionId

- **Field API Name:** `KQ_OriginalPrescriptionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OriginalPrescriptionId

### KQ_PayerId

- **Field API Name:** `KQ_PayerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PayerId

### KQ_PrescriberId

- **Field API Name:** `KQ_PrescriberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrescriberId

### KQ_PriorityCodeId

- **Field API Name:** `KQ_PriorityCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PriorityCodeId

### KQ_RequestedById

- **Field API Name:** `KQ_RequestedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestedById

### MemberPlanId

- **Field API Name:** `ssot__MemberPlanId__c`
- **Data Type:** TEXT
- **Description:** Represents details about the insurance coverage for a member or subscriber.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the benefit verification request.

### OriginalPrescriptionId

- **Field API Name:** `ssot__OriginalPrescriptionId__c`
- **Data Type:** TEXT
- **Description:** The original prescription associated with the care benefit verify request.

### OriginalPrescriptionObject

- **Field API Name:** `ssot__OriginalPrescriptionObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Original Prescription field record.

### PayerId

- **Field API Name:** `ssot__PayerId__c`
- **Data Type:** TEXT
- **Description:** The payer associated with the care benefit verify request.

### PrescriberId

- **Field API Name:** `ssot__PrescriberId__c`
- **Data Type:** TEXT
- **Description:** The prescriber associated with the care benefit verify request.

### PriorityCodeId

- **Field API Name:** `ssot__PriorityCodeId__c`
- **Data Type:** TEXT
- **Description:** The priority code associated with the care benefit verify request.

### RequestDate

- **Field API Name:** `ssot__RequestDate__c`
- **Data Type:** DATETIME
- **Description:** Date of verification request.

### RequestedById

- **Field API Name:** `ssot__RequestedById__c`
- **Data Type:** TEXT
- **Description:** Person or organization requesting verification.

### StatusReasonCode

- **Field API Name:** `ssot__StatusReasonCode__c`
- **Data Type:** TEXT
- **Description:** Response to verification request.

### VerificationStatus

- **Field API Name:** `ssot__VerificationStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the verification request.
