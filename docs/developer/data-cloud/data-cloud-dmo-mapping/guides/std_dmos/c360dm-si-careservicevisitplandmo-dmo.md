---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9ef009d146ced7aee3d34d44ff304a364ae979da3d54f7e33276383c5000961
title: Care Service Visit Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careservicevisitplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careservicevisitplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 743a91b55c9a82b2b28cc0eddc9c96f5e41c7f13748c4de35489213581d63d42
products:
  - Data 360
---
# Care Service Visit Plan DMO

The Care Service Visit Plan DMO represents the association between a service request and a series of visits performed as part of the service.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CareServiceVisitPlan_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ClinicalServiceRequestId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **AuthorizationReferenceId** has a FOREIGNKEY relationship with the [Care Request Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestitemdmo-dmo.md) `Id` field.
- **CarePlanId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **CarePlanDetailId** has a FOREIGNKEY relationship with the [Care Plan Detail DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandetaildmo-dmo.md) `Id` field.
- **GoalAssignmentId** has a FOREIGNKEY relationship with the [Goal Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goalassignmentdmo-dmo.md) `Id` field.
- **ActionPlanId** has a FOREIGNKEY relationship with the [Action Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplandmo-dmo.md) `Id` field.


## Fields

- [ActionPlanId](#actionplanid)
- [ApprovedVisitCount](#approvedvisitcount)
- [AssignedVisitCount](#assignedvisitcount)
- [AuthorizationReferenceId](#authorizationreferenceid)
- [CarePlanDetailId](#careplandetailid)
- [CarePlanId](#careplanid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalServiceRequestId](#clinicalservicerequestid)
- [CompletedVisitCount](#completedvisitcount)
- [CreatedVisitCount](#createdvisitcount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GoalAssignmentId](#goalassignmentid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsServiceAuthRequired](#isserviceauthrequired)
- [KQ_ActionPlanId](#kq_actionplanid)
- [KQ_AuthorizationReferenceId](#kq_authorizationreferenceid)
- [KQ_CarePlanDetailId](#kq_careplandetailid)
- [KQ_CarePlanId](#kq_careplanid)
- [KQ_ClinicalServiceRequestId](#kq_clinicalservicerequestid)
- [KQ_GoalAssignmentId](#kq_goalassignmentid)
- [KQ_Id](#kq_id)
- [KQ_VisitPlanId](#kq_visitplanid)
- [UnassignedVisitCount](#unassignedvisitcount)
- [VisitPlanId](#visitplanid)

### ActionPlanId

- **Field API Name:** `ActionPlanId__c`
- **Data Type:** TEXT
- **Description:** The ID of the action plan associated with the care service visit plan.

### ApprovedVisitCount

- **Field API Name:** `ApprovedVisitCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of approved visits in the planned care service.

### AssignedVisitCount

- **Field API Name:** `AssignedVisitCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of assigned visits in the planned care service.

### AuthorizationReferenceId

- **Field API Name:** `AuthorizationReferenceId__c`
- **Data Type:** TEXT
- **Description:** The ID of the care request item that is the record of authorization for the visits.

### CarePlanDetailId

- **Field API Name:** `CarePlanDetailId__c`
- **Data Type:** TEXT
- **Description:** The ID of the care plan detail associated with the care service visit plan.

### CarePlanId

- **Field API Name:** `CarePlanId__c`
- **Data Type:** TEXT
- **Description:** The ID of the care plan associated with the care service visit plan.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalServiceRequestId

- **Field API Name:** `ClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** The ID of the clinical service request associated with the care service visit plan.

### CompletedVisitCount

- **Field API Name:** `CompletedVisitCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of completed visits in the planned care service.

### CreatedVisitCount

- **Field API Name:** `CreatedVisitCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of created visits in the planned care service.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GoalAssignmentId

- **Field API Name:** `GoalAssignmentId__c`
- **Data Type:** TEXT
- **Description:** The ID of the goal assignment associated with the care service visit plan.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsServiceAuthRequired

- **Field API Name:** `IsServiceAuthRequired__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the service must be authorized before it is provided.

### KQ_ActionPlanId

- **Field API Name:** `KQ_ActionPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionPlanId

### KQ_AuthorizationReferenceId

- **Field API Name:** `KQ_AuthorizationReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthorizationReferenceId

### KQ_CarePlanDetailId

- **Field API Name:** `KQ_CarePlanDetailId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanDetailId

### KQ_CarePlanId

- **Field API Name:** `KQ_CarePlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanId

### KQ_ClinicalServiceRequestId

- **Field API Name:** `KQ_ClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalServiceRequestId

### KQ_GoalAssignmentId

- **Field API Name:** `KQ_GoalAssignmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GoalAssignmentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_VisitPlanId

- **Field API Name:** `KQ_VisitPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VisitPlanId

### UnassignedVisitCount

- **Field API Name:** `UnassignedVisitCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of unassigned visits in the planned care service.

### VisitPlanId

- **Field API Name:** `VisitPlanId__c`
- **Data Type:** TEXT
- **Description:** The ID of the series of visits planned for the care service.
