---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25b03a86ee6c4d2533597cb2090fc848a0ff234f6f81bd94c0bb500f1d73a6c9
title: Claim DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-claimdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 600329b884a2b0b1aa7459544cdf8cdbbcced39e661ddd80b117556bf577773a
products:
  - Data 360
---
# Claim DMO

## Object Properties

**Object API Name:** `ssot__Claim__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubTypeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **TypeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ResponsiblePartyId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ServicingLocationId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **ServicingLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **StatusId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ClaimantId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PrimaryInsuredAssetId** has a FOREIGNKEY relationship with the [Insurance Policy Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicyassetdmo-dmo.md) `Id` field.
- **PriorityId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ResponsiblePartyId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **IncidentId** has a FOREIGNKEY relationship with the [Incident DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-incidentdmo-dmo.md) `Id` field.
- **InsurancePolicyId** has a FOREIGNKEY relationship with the [Insurance Policy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicydmo-dmo.md) `Id` field.
- **InsurancePolicyId** has a FOREIGNKEY relationship with the [Member Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-memberplandmo-dmo.md) `Id` field.
- **InsurerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AuthoredById** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ClaimPaymentId** has a FOREIGNKEY relationship with the [Claim Payment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimpaymentdmo-dmo.md) `Id` field.
- **ClaimantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ClaimantId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **PayeeRecordId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **PayeeRecordId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **PayeeRecordId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **PayeeRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PayeeRecordId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [ApprovedAmount](#approvedamount)
- [AssessmentDateTime](#assessmentdatetime)
- [AuthoredById](#authoredbyid)
- [AuthoredByObject](#authoredbyobject)
- [BilledAmount](#billedamount)
- [BillingEndDate](#billingenddate)
- [BillingEndDt](#billingenddt)
- [BillingStartDate](#billingstartdate)
- [BillingStartDt](#billingstartdt)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelType](#channeltype)
- [ClaimantId](#claimantid)
- [ClaimantObject](#claimantobject)
- [ClaimPaymentId](#claimpaymentid)
- [CoPayAmount](#copayamount)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeductibleAmount](#deductibleamount)
- [DeductibleUnallocatedAmount](#deductibleunallocatedamount)
- [Description](#description)
- [DispositionText](#dispositiontext)
- [EligibleAmount](#eligibleamount)
- [EligiblePercent](#eligiblepercent)
- [FinalizedDateTime](#finalizeddatetime)
- [Id](#id)
- [IncidentId](#incidentid)
- [InitiationDateTime](#initiationdatetime)
- [InitiationDt](#initiationdt)
- [InsurancePolicyId](#insurancepolicyid)
- [InsurancePolicyObject](#insurancepolicyobject)
- [InsurerId](#insurerid)
- [InternalOrganizationId](#internalorganizationid)
- [IsClosed](#isclosed)
- [IsDriveable](#isdriveable)
- [IsInhabitable](#isinhabitable)
- [KQ_AuthoredById](#kq_authoredbyid)
- [KQ_ClaimantId](#kq_claimantid)
- [KQ_ClaimPaymentId](#kq_claimpaymentid)
- [KQ_Id](#kq_id)
- [KQ_IncidentId](#kq_incidentid)
- [KQ_InsurancePolicyId](#kq_insurancepolicyid)
- [KQ_InsurerId](#kq_insurerid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_PayeeRecordId](#kq_payeerecordid)
- [KQ_PrimaryInsuredAssetId](#kq_primaryinsuredassetid)
- [KQ_PriorityId](#kq_priorityid)
- [KQ_ResponsiblePartyId](#kq_responsiblepartyid)
- [KQ_ServicingLocationId](#kq_servicinglocationid)
- [KQ_StatusId](#kq_statusid)
- [KQ_SubTypeId](#kq_subtypeid)
- [KQ_TypeId](#kq_typeid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [LossDateTime](#lossdatetime)
- [LossType](#losstype)
- [Name](#name)
- [OutcomeType](#outcometype)
- [OwnerId](#ownerid)
- [PayableAmount](#payableamount)
- [PayeeObject](#payeeobject)
- [PayeeRecordId](#payeerecordid)
- [PayeeType](#payeetype)
- [PreauthIdentifier](#preauthidentifier)
- [PrimaryInsuredAssetId](#primaryinsuredassetid)
- [PriorityId](#priorityid)
- [ReasonText](#reasontext)
- [ReasonType](#reasontype)
- [ResponsiblePartyId](#responsiblepartyid)
- [ResponsiblePartyObject](#responsiblepartyobject)
- [ServicingLocationId](#servicinglocationid)
- [ServicingLocationObject](#servicinglocationobject)
- [SiteVisitDateTime](#sitevisitdatetime)
- [StatusId](#statusid)
- [SubmittedAmount](#submittedamount)
- [SubTypeId](#subtypeid)
- [SummaryText](#summarytext)
- [TaxAmount](#taxamount)
- [TentativeServiceDate](#tentativeservicedate)
- [TotalCoInsAmount](#totalcoinsamount)
- [TotalCoInsuranceAmt](#totalcoinsuranceamt)
- [TotalCoPayAmount](#totalcopayamount)
- [TotalDeductibleAmount](#totaldeductibleamount)
- [TotalDeductibleUnallocatedAmount](#totaldeductibleunallocatedamount)
- [TotalEligibleAmount](#totaleligibleamount)
- [TotalEligiblePercent](#totaleligiblepercent)
- [TotalPayableAmount](#totalpayableamount)
- [TotalTaxAmount](#totaltaxamount)
- [TypeId](#typeid)
- [UniqueIdentifier](#uniqueidentifier)

### ApprovedAmount

- **Field API Name:** `ssot__ApprovedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount that was approved for the repair of damages based on an agent's inspection.

### AssessmentDateTime

- **Field API Name:** `ssot__AssessmentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date on which the claim was officially assessed.

### AuthoredById

- **Field API Name:** `ssot__AuthoredById__c`
- **Data Type:** TEXT
- **Description:** Represents an Individual who authored/created the claim, predetermination or preauthorization.

### AuthoredByObject

- **Field API Name:** `ssot__AuthoredByObject__c`
- **Data Type:** TEXT
- **Description:** The object name for the Entered By field record.

### BilledAmount

- **Field API Name:** `ssot__BilledAmount__c`
- **Data Type:** DOUBLE
- **Description:** The actual billed amount that was being claimed.

### BillingEndDate

- **Field API Name:** `ssot__BillingEndDate__c`
- **Data Type:** DATETIME
- **Description:** The end date of the billing billing period for which the claim charges being submitted.

### BillingEndDt

- **Field API Name:** `ssot__BillingEndDt__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the billing end dt in the YYYY-MM-DD format.

### BillingStartDate

- **Field API Name:** `ssot__BillingStartDate__c`
- **Data Type:** DATETIME
- **Description:** The start date of the billing billing period for which the claim charges being submitted.

### BillingStartDt

- **Field API Name:** `ssot__BillingStartDt__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the billing start dt in the YYYY-MM-DD format.

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** The category of the claim record. For example, Claim, Preauthorization, Predetermination.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelType

- **Field API Name:** `ssot__ChannelType__c`
- **Data Type:** TEXT
- **Description:** Represnts the communication channel type for claim.

### ClaimantId

- **Field API Name:** `ssot__ClaimantId__c`
- **Data Type:** TEXT
- **Description:** The Account/Party to whom the professional services and/or products have been supplied or are being considered and for whom actual for forecast reimbursement is sought.

### ClaimantObject

- **Field API Name:** `ssot__ClaimantObject__c`
- **Data Type:** TEXT
- **Description:** The object name for the claimant field record.

### ClaimPaymentId

- **Field API Name:** `ssot__ClaimPaymentId__c`
- **Data Type:** TEXT
- **Description:** The reference to final claim payment done for the claim.

### CoPayAmount

- **Field API Name:** `ssot__CoPayAmount__c`
- **Data Type:** DOUBLE
- **Description:** The co-pay amount for patient.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeductibleAmount

- **Field API Name:** `ssot__DeductibleAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount deducted from the eligible amount prior to adjudication.

### DeductibleUnallocatedAmount

- **Field API Name:** `ssot__DeductibleUnallocatedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of deductible that's  not allocated to other line items.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Claim.

### DispositionText

- **Field API Name:** `DispositionText__c`
- **Data Type:** TEXT
- **Description:** The adjudication result or claim disposition status.

### EligibleAmount

- **Field API Name:** `ssot__EligibleAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount of the change which is considered for adjudication.

### EligiblePercent

- **Field API Name:** `ssot__EligiblePercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage value for eligible percent of the claim.

### FinalizedDateTime

- **Field API Name:** `ssot__FinalizedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Represnts the data on which claim was marked as resolved, with claim status as approved or rejected.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Claim record. Maximum size is 15 characters.

### IncidentId

- **Field API Name:** `ssot__IncidentId__c`
- **Data Type:** TEXT
- **Description:** The incident/accident/occurence event which resulted into filing this claim.

### InitiationDateTime

- **Field API Name:** `ssot__InitiationDateTime__c`
- **Data Type:** DATETIME
- **Description:** Represent the date on which the claim is initiated.

### InitiationDt

- **Field API Name:** `ssot__InitiationDt__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the initiation dt in the YYYY-MM-DD format.

### InsurancePolicyId

- **Field API Name:** `ssot__InsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** The insurance policy record id.

### InsurancePolicyObject

- **Field API Name:** `ssot__InsurancePolicyObject__c`
- **Data Type:** TEXT
- **Description:** The object name for the Insurance Policy field record.

### InsurerId

- **Field API Name:** `ssot__InsurerId__c`
- **Data Type:** TEXT
- **Description:** The Account/Party responsible for reimbursement of the claim.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsClosed

- **Field API Name:** `IsClosed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the claim is closed.

### IsDriveable

- **Field API Name:** `ssot__IsDriveable__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the asset/vehicle is drivable after the accident. The default value is False.

### IsInhabitable

- **Field API Name:** `ssot__IsInhabitable__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the asset/property is inhabitable after the accident. The default value is False.

### KQ_AuthoredById

- **Field API Name:** `KQ_AuthoredById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthoredById

### KQ_ClaimantId

- **Field API Name:** `KQ_ClaimantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimantId

### KQ_ClaimPaymentId

- **Field API Name:** `KQ_ClaimPaymentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimPaymentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IncidentId

- **Field API Name:** `KQ_IncidentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IncidentId

### KQ_InsurancePolicyId

- **Field API Name:** `KQ_InsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InsurancePolicyId

### KQ_InsurerId

- **Field API Name:** `KQ_InsurerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InsurerId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_PayeeRecordId

- **Field API Name:** `KQ_PayeeRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PayeeRecordId

### KQ_PrimaryInsuredAssetId

- **Field API Name:** `KQ_PrimaryInsuredAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryInsuredAssetId

### KQ_PriorityId

- **Field API Name:** `KQ_PriorityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PriorityId

### KQ_ResponsiblePartyId

- **Field API Name:** `KQ_ResponsiblePartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ResponsiblePartyId

### KQ_ServicingLocationId

- **Field API Name:** `KQ_ServicingLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServicingLocationId

### KQ_StatusId

- **Field API Name:** `KQ_StatusId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StatusId

### KQ_SubTypeId

- **Field API Name:** `KQ_SubTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubTypeId

### KQ_TypeId

- **Field API Name:** `KQ_TypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TypeId

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the claim was last modified.

### LossDateTime

- **Field API Name:** `ssot__LossDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date on which the accident took place.

### LossType

- **Field API Name:** `ssot__LossType__c`
- **Data Type:** TEXT
- **Description:** The type of the loss for which the claim was initiated. For example, partial loss, repair, replacement.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Claim.

### OutcomeType

- **Field API Name:** `ssot__OutcomeType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the outcome type.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** Represents ID of the record owner.

### PayableAmount

- **Field API Name:** `ssot__PayableAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount payable under the coverage.

### PayeeObject

- **Field API Name:** `PayeeObject__c`
- **Data Type:** TEXT
- **Description:** The object type of the payee, such as Account, Contact, Provider, etc.

### PayeeRecordId

- **Field API Name:** `PayeeRecordId__c`
- **Data Type:** TEXT
- **Description:** The reference ID of the payee record.

### PayeeType

- **Field API Name:** `PayeeType__c`
- **Data Type:** TEXT
- **Description:** The type of payee, such as Subscriber or Provider.

### PreauthIdentifier

- **Field API Name:** `PreauthIdentifier__c`
- **Data Type:** TEXT
- **Description:** The reference number of the prior authorization.

### PrimaryInsuredAssetId

- **Field API Name:** `ssot__PrimaryInsuredAssetId__c`
- **Data Type:** TEXT
- **Description:** The primary insured asset for the claim.

### PriorityId

- **Field API Name:** `ssot__PriorityId__c`
- **Data Type:** TEXT
- **Description:** The priority of processing the claim request. For example, Immediate, Normal, Deferred.

### ReasonText

- **Field API Name:** `ssot__ReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason for initiating the claim.

### ReasonType

- **Field API Name:** `ssot__ReasonType__c`
- **Data Type:** TEXT
- **Description:** The type of the claim reason belong to. For example, Natural Disaster, Accident.

### ResponsiblePartyId

- **Field API Name:** `ssot__ResponsiblePartyId__c`
- **Data Type:** TEXT
- **Description:** The party which is responsible for the claim, predetermination or preauthorization.

### ResponsiblePartyObject

- **Field API Name:** `ssot__ResponsiblePartyObject__c`
- **Data Type:** TEXT
- **Description:** The object name for the Responsible Party field record.

### ServicingLocationId

- **Field API Name:** `ssot__ServicingLocationId__c`
- **Data Type:** TEXT
- **Description:** The servicing facility/location where the services were provided.

### ServicingLocationObject

- **Field API Name:** `ssot__ServicingLocationObject__c`
- **Data Type:** TEXT
- **Description:** The object name for the Servicing Location field record.

### SiteVisitDateTime

- **Field API Name:** `ssot__SiteVisitDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp for when the agent visited the site of the accident or the place where the vehicle was moved after the accident.

### StatusId

- **Field API Name:** `ssot__StatusId__c`
- **Data Type:** TEXT
- **Description:** The status of the claim record. For example, Draft, Cancelled, Active, Entered in Error.

### SubmittedAmount

- **Field API Name:** `ssot__SubmittedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total submitted amount for the claim or group or line item.

### SubTypeId

- **Field API Name:** `ssot__SubTypeId__c`
- **Data Type:** TEXT
- **Description:** The finer grained suite of claim type which may convey additional information. For example, Inpatient, Outpatient, Specialty Service.

### SummaryText

- **Field API Name:** `ssot__SummaryText__c`
- **Data Type:** TEXT
- **Description:** The human readable summary of the status of the claim.

### TaxAmount

- **Field API Name:** `ssot__TaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The tax amount for the claim.

### TentativeServiceDate

- **Field API Name:** `ssot__TentativeServiceDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the tentative service date in the YYYY-MM-DD format.

### TotalCoInsAmount

- **Field API Name:** `TotalCoInsAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total co ins amount. Do not include currency symbols or commas.

### TotalCoInsuranceAmt

- **Field API Name:** `ssot__TotalCoInsuranceAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the total co insurance amt. Do not include currency symbols or commas.

### TotalCoPayAmount

- **Field API Name:** `ssot__TotalCoPayAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total co-pay amount for patient.

### TotalDeductibleAmount

- **Field API Name:** `ssot__TotalDeductibleAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount deducted from the eligible amount prior to adjudication.

### TotalDeductibleUnallocatedAmount

- **Field API Name:** `ssot__TotalDeductibleUnallocatedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of deductible that's  not allocated to other line items.

### TotalEligibleAmount

- **Field API Name:** `ssot__TotalEligibleAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of the change which is considered for adjudication.

### TotalEligiblePercent

- **Field API Name:** `ssot__TotalEligiblePercent__c`
- **Data Type:** DOUBLE
- **Description:** The total eligible percentage.

### TotalPayableAmount

- **Field API Name:** `ssot__TotalPayableAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount payable under the claim.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total tax amount.

### TypeId

- **Field API Name:** `ssot__TypeId__c`
- **Data Type:** TEXT
- **Description:** The type of the claim record. For example, Oral, Pharmacy, Vision, Institutional.

### UniqueIdentifier

- **Field API Name:** `ssot__UniqueIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the claim.
