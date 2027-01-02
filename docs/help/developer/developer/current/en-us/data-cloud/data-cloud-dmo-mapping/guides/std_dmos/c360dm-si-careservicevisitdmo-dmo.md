---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 501848578a93ffebc0a9b734cb099e8be6df5268d4f899653d132409ca17876e
title: Care Service Visit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careservicevisitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careservicevisitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a06f67a892dff5f97781be3f2e20b5683fe9e1397088e15fb88f0a4a3793afe9
products:
  - Data 360
---
# Care Service Visit DMO

The Care Service Visit DMO represents the association between a service request or referral request (ClinicalServiceRequest) and a specific visit (ServiceAppointment) performed as part of the service or referral.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CareServiceVisit_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ClinicalServiceRequestId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **ServiceAppointmentId** has a FOREIGNKEY relationship with the [Service Appointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceappointmentdmo-dmo.md) `Id` field.
- **CarePlanId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **CarePlanDetailId** has a FOREIGNKEY relationship with the [Care Plan Detail DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandetaildmo-dmo.md) `Id` field.
- **GoalAssignmentId** has a FOREIGNKEY relationship with the [Goal Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goalassignmentdmo-dmo.md) `Id` field.
- **ActionPlanId** has a FOREIGNKEY relationship with the [Action Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplandmo-dmo.md) `Id` field.
- **CareServiceVisitPlanId** has a FOREIGNKEY relationship with the [Care Service Visit Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careservicevisitplandmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **StartedById** has a FOREIGNKEY relationship with the [Work Resource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workresourcedmo-dmo.md) `Id` field.
- **EndedById** has a FOREIGNKEY relationship with the [Work Resource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workresourcedmo-dmo.md) `Id` field.
- **QuoteId** has a FOREIGNKEY relationship with the [Quote DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-quotedmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [ActionPlanId](#actionplanid)
- [AutoVrfyVisitEndDateTm](#autovrfyvisitenddatetm)
- [AutoVrfyVisitStartDateTm](#autovrfyvisitstartdatetm)
- [CarePlanDetailId](#careplandetailid)
- [CarePlanId](#careplanid)
- [CareServiceVisitPlanId](#careservicevisitplanid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalServiceRequestId](#clinicalservicerequestid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndedById](#endedbyid)
- [GoalAssignmentId](#goalassignmentid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ActionPlanId](#kq_actionplanid)
- [KQ_CarePlanDetailId](#kq_careplandetailid)
- [KQ_CarePlanId](#kq_careplanid)
- [KQ_CareServiceVisitPlanId](#kq_careservicevisitplanid)
- [KQ_ClinicalServiceRequestId](#kq_clinicalservicerequestid)
- [KQ_EndedById](#kq_endedbyid)
- [KQ_GoalAssignmentId](#kq_goalassignmentid)
- [KQ_Id](#kq_id)
- [KQ_QuoteId](#kq_quoteid)
- [KQ_ServiceAppointmentId](#kq_serviceappointmentid)
- [KQ_StartedById](#kq_startedbyid)
- [MnlVrfyVisitEndDateTm](#mnlvrfyvisitenddatetm)
- [MnlVrfyVisitStartDateTm](#mnlvrfyvisitstartdatetm)
- [QuoteId](#quoteid)
- [RelatedVisitId](#relatedvisitid)
- [RelationshipType](#relationshiptype)
- [ServiceAppointmentId](#serviceappointmentid)
- [StartedById](#startedbyid)
- [VisitType](#visittype)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the account associated with the patient who received the care service.

### ActionPlanId

- **Field API Name:** `ActionPlanId__c`
- **Data Type:** TEXT
- **Description:** The ID of the action plan associated with the care service visit.

### AutoVrfyVisitEndDateTm

- **Field API Name:** `AutoVrfyVisitEndDateTm__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of the care service visit that is automatically updated from the care giver's mobile device.

### AutoVrfyVisitStartDateTm

- **Field API Name:** `AutoVrfyVisitStartDateTm__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of the care service visit that is automatically updated from the care giver's mobile device.

### CarePlanDetailId

- **Field API Name:** `CarePlanDetailId__c`
- **Data Type:** TEXT
- **Description:** The ID of the care plan detail associated with the care service visit.

### CarePlanId

- **Field API Name:** `CarePlanId__c`
- **Data Type:** TEXT
- **Description:** The ID of the care plan associated with the care service visit.

### CareServiceVisitPlanId

- **Field API Name:** `CareServiceVisitPlanId__c`
- **Data Type:** TEXT
- **Description:** The ID of the care service visit plan associated with the care service visit.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalServiceRequestId

- **Field API Name:** `ClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** The ID of the clinical service request associated with the care service visit.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndedById

- **Field API Name:** `EndedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the care giver who ended the care service visit.

### GoalAssignmentId

- **Field API Name:** `GoalAssignmentId__c`
- **Data Type:** TEXT
- **Description:** The ID of the goal assignment associated with the care service visit.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ActionPlanId

- **Field API Name:** `KQ_ActionPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionPlanId

### KQ_CarePlanDetailId

- **Field API Name:** `KQ_CarePlanDetailId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanDetailId

### KQ_CarePlanId

- **Field API Name:** `KQ_CarePlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanId

### KQ_CareServiceVisitPlanId

- **Field API Name:** `KQ_CareServiceVisitPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareServiceVisitPlanId

### KQ_ClinicalServiceRequestId

- **Field API Name:** `KQ_ClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalServiceRequestId

### KQ_EndedById

- **Field API Name:** `KQ_EndedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EndedById

### KQ_GoalAssignmentId

- **Field API Name:** `KQ_GoalAssignmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GoalAssignmentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_QuoteId

- **Field API Name:** `KQ_QuoteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for QuoteId

### KQ_ServiceAppointmentId

- **Field API Name:** `KQ_ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceAppointmentId

### KQ_StartedById

- **Field API Name:** `KQ_StartedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StartedById

### MnlVrfyVisitEndDateTm

- **Field API Name:** `MnlVrfyVisitEndDateTm__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of the care service visit that is verified and updated by a care professional from the Home Health agency.

### MnlVrfyVisitStartDateTm

- **Field API Name:** `MnlVrfyVisitStartDateTm__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of the care service visit that is verified and updated by a care professional from the Home Health agency.

### QuoteId

- **Field API Name:** `QuoteId__c`
- **Data Type:** TEXT
- **Description:** The ID of the quote or party appointment request that is the source of the care service visit.

### RelatedVisitId

- **Field API Name:** `RelatedVisitId__c`
- **Data Type:** TEXT
- **Description:** The ID of the related care service visit associated with this care service visit.

### RelationshipType

- **Field API Name:** `RelationshipType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of related visit that is associated with the care service visit.

### ServiceAppointmentId

- **Field API Name:** `ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** The ID of the service appointment associated with the care service visit.

### StartedById

- **Field API Name:** `StartedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the care giver who started the care service visit.

### VisitType

- **Field API Name:** `VisitType__c`
- **Data Type:** TEXT
- **Description:** The type of the care service visit.
