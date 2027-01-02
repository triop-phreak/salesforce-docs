---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92615ef3ea22a3d8bc6aaf84937e8a163457133b73c8d4a288e2c5de9731ac6d
title: Action Plan Template Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-actionplantemplateassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplantemplateassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dca95183ce6c16f5f606c0e7b17876230cc851692c4825ca07ac0d9b460bf8ed
products:
  - Data 360
---
# Action Plan Template Assignment DMO

## Object Properties

**Object API Name:** `ssot__ActionPlanTemplateAssignment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssociatedObjectId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **ActionPlanTemplateVersionId** has a FOREIGNKEY relationship with the [Action Plan Template Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplantemplateversiondmo-dmo.md) `Id` field.
- **AssociatedObjectId** has a FOREIGNKEY relationship with the [Program Term Application Timeline DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programtermapplicationtimelinedmo-dmo.md) `Id` field.


## Fields

- [ActionPlanTemplateVersionId](#actionplantemplateversionid)
- [AssignmentQueueName](#assignmentqueuename)
- [AssignmentSize](#assignmentsize)
- [AssignmentType](#assignmenttype)
- [AssociatedObjectId](#associatedobjectid)
- [AssociatedObjectObject](#associatedobjectobject)
- [AssociatedRecordType](#associatedrecordtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsApplicable](#isapplicable)
- [IsRequired](#isrequired)
- [KQ_ActionPlanTemplateVersionId](#kq_actionplantemplateversionid)
- [KQ_AssociatedObjectId](#kq_associatedobjectid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Status](#status)
- [TemplateDisplayOrderNumber](#templatedisplayordernumber)

### ActionPlanTemplateVersionId

- **Field API Name:** `ssot__ActionPlanTemplateVersionId__c`
- **Data Type:** TEXT
- **Description:** The version of the Action Plan Template.

### AssignmentQueueName

- **Field API Name:** `ssot__AssignmentQueueName__c`
- **Data Type:** TEXT
- **Description:** The developer name of the queue that owns the generated Action Plan records from the Action Plan Template Assignment.

### AssignmentSize

- **Field API Name:** `ssot__AssignmentSize__c`
- **Data Type:** DOUBLE
- **Description:** The number of records that are created for the Assignment.

### AssignmentType

- **Field API Name:** `ssot__AssignmentType__c`
- **Data Type:** TEXT
- **Description:** The type of Action Plan Template for the Assignment, for example, Faculty Review.

### AssociatedObjectId

- **Field API Name:** `ssot__AssociatedObjectId__c`
- **Data Type:** TEXT
- **Description:** The object the Action Plan Template is associated with.

### AssociatedObjectObject

- **Field API Name:** `ssot__AssociatedObjectObject__c`
- **Data Type:** TEXT
- **Description:** The object of the object the Action Plan Template is associated with.

### AssociatedRecordType

- **Field API Name:** `ssot__AssociatedRecordType__c`
- **Data Type:** TEXT
- **Description:** The Record Type assigned to the Action Plan Template Assignment.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** Required. A unique, system-generated identifier for this ActionPlanTemplateAssignment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsApplicable

- **Field API Name:** `ssot__IsApplicable__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Action Plan Template Assignment applies to the associated object (true) or not (false).

### IsRequired

- **Field API Name:** `ssot__IsRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Action Plan Template Assignment is required (true) or not (false).

### KQ_ActionPlanTemplateVersionId

- **Field API Name:** `KQ_ActionPlanTemplateVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionPlanTemplateVersionId

### KQ_AssociatedObjectId

- **Field API Name:** `KQ_AssociatedObjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssociatedObjectId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Action Plan Template Assignment.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The Status of the Action Plan Template Assignment.

### TemplateDisplayOrderNumber

- **Field API Name:** `ssot__TemplateDisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** The Display Order of the Action Plan Template within the context of the reference record.
