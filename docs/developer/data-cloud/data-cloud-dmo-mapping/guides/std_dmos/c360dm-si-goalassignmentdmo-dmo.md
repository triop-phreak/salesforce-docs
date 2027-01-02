---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5310948a04c0d290f545426690a81f37587780566cf3d5a04c2841ee15b6b84
title: Goal Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-goalassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goalassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fee00967555d29ac2ddab95c2d8daac92e7d340e816af576ed7d183f82d83a8c
products:
  - Data 360
---
# Goal Assignment DMO

## Object Properties

**Object API Name:** `ssot__GoalAssignment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentRecordId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **GoalDefinitionId** has a FOREIGNKEY relationship with the [Goal Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goaldefinitiondmo-dmo.md) `Id` field.
- **GoalAssigneeId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **GoalAssigneeId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **DescriptionCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **AssignedByRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AssignedByRecordId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AssignedByRecordId** has a FOREIGNKEY relationship with the [Healthcare Practitioner Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md) `Id` field.
- **AssignedByRecordId** has a FOREIGNKEY relationship with the [Healthcare Performer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareperformerdmo-dmo.md) `Id` field.
- **DescriptionCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **AssignedByRecordId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Goal Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goalassignmentdmo-dmo.md) `Id` field.


## Fields

- [AssignedByObject](#assignedbyobject)
- [AssignedByRecordId](#assignedbyrecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletionDate](#completiondate)
- [CompletionPercent](#completionpercent)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DescriptionCodeId](#descriptioncodeid)
- [DescriptionCodeObject](#descriptioncodeobject)
- [GoalAssigneeId](#goalassigneeid)
- [GoalAssignmentPriority](#goalassignmentpriority)
- [GoalAssignmentStatus](#goalassignmentstatus)
- [GoalDefinitionId](#goaldefinitionid)
- [GoalType](#goaltype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsContinuousGoal](#iscontinuousgoal)
- [KQ_AssignedByRecordId](#kq_assignedbyrecordid)
- [KQ_DescriptionCodeId](#kq_descriptioncodeid)
- [KQ_GoalAssigneeId](#kq_goalassigneeid)
- [KQ_GoalDefinitionId](#kq_goaldefinitionid)
- [KQ_Id](#kq_id)
- [KQ_ParentRecordId](#kq_parentrecordid)
- [Name](#name)
- [ParentRecordId](#parentrecordid)
- [ProgressStatus](#progressstatus)
- [StartDate](#startdate)
- [StatusDateTime](#statusdatetime)
- [StatusReasonText](#statusreasontext)
- [TargetCompletionDate](#targetcompletiondate)

### AssignedByObject

- **Field API Name:** `ssot__AssignedByObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Assigned By field record.

### AssignedByRecordId

- **Field API Name:** `ssot__AssignedByRecordId__c`
- **Data Type:** TEXT
- **Description:** The references the person who assigned the goal.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletionDate

- **Field API Name:** `ssot__CompletionDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the goal is completed.

### CompletionPercent

- **Field API Name:** `ssot__CompletionPercent__c`
- **Data Type:** DOUBLE
- **Description:** Indicates the progress made on the assigned goal in percentage.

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
- **Description:** The description of goal assignment record.

### DescriptionCodeId

- **Field API Name:** `ssot__DescriptionCodeId__c`
- **Data Type:** TEXT
- **Description:** The human-readable and/or coded description of a specific desired objective of care.

### DescriptionCodeObject

- **Field API Name:** `ssot__DescriptionCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Description Code field record.

### GoalAssigneeId

- **Field API Name:** `ssot__GoalAssigneeId__c`
- **Data Type:** TEXT
- **Description:** The assignee associated with the goal assignment.

### GoalAssignmentPriority

- **Field API Name:** `ssot__GoalAssignmentPriority__c`
- **Data Type:** TEXT
- **Description:** The priority of the goal assignment.

### GoalAssignmentStatus

- **Field API Name:** `ssot__GoalAssignmentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the assigned goal.

### GoalDefinitionId

- **Field API Name:** `ssot__GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The goal definition associated with the goal assignment.

### GoalType

- **Field API Name:** `ssot__GoalType__c`
- **Data Type:** TEXT
- **Description:** Specifies if the goal applies to a group or an individual.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GoalAssignment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsContinuousGoal

- **Field API Name:** `ssot__IsContinuousGoal__c`
- **Data Type:** BOOLEAN
- **Description:** After meeting the goal, ongoing activity is needed to sustain the goal objective.

### KQ_AssignedByRecordId

- **Field API Name:** `KQ_AssignedByRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedByRecordId

### KQ_DescriptionCodeId

- **Field API Name:** `KQ_DescriptionCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DescriptionCodeId

### KQ_GoalAssigneeId

- **Field API Name:** `KQ_GoalAssigneeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GoalAssigneeId

### KQ_GoalDefinitionId

- **Field API Name:** `KQ_GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GoalDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentRecordId

- **Field API Name:** `KQ_ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentRecordId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the goal assignment record.

### ParentRecordId

- **Field API Name:** `ssot__ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** The care plan or benefit assignment object associated with the goal assignment.

### ProgressStatus

- **Field API Name:** `ssot__ProgressStatus__c`
- **Data Type:** TEXT
- **Description:** Describes the progression, or lack thereof, towards the goal against the target.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the assigned goal.

### StatusDateTime

- **Field API Name:** `ssot__StatusDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the current status was set.

### StatusReasonText

- **Field API Name:** `ssot__StatusReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason for the current status.

### TargetCompletionDate

- **Field API Name:** `ssot__TargetCompletionDate__c`
- **Data Type:** DATEONLY
- **Description:** The date by when the assigned goal is targeted to be completed.
