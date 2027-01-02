---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d7bea570dcbd7c503f9cdeae7f87e60fec3308c372980c75df770e177a38ffe
title: Action Plan Template DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-actionplantemplatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplantemplatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62d80cc6ab25c8153efaf43f178331db635cc01b91208e789f53b12a16394665
products:
  - Data 360
---
# Action Plan Template DMO

## Object Properties

**Object API Name:** `ssot__ActionPlanTemplate__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TargetEntityTypeId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **TargetEntityTypeId** has a FOREIGNKEY relationship with the [Program Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.md) `Id` field.
- **TargetEntityTypeId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **TargetEntityTypeId** has a FOREIGNKEY relationship with the [Saved Application Reference DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-savedapplicationreferencedmo-dmo.md) `Id` field.
- **TargetEntityTypeId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **TargetEntityTypeId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.
- **TargetEntityTypeId** has a FOREIGNKEY relationship with the [Application Review DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationreviewdmo-dmo.md) `Id` field.
- **TargetEntityTypeId** has a FOREIGNKEY relationship with the [Application Decision DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdecisiondmo-dmo.md) `Id` field.
- **TargetEntityTypeId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **TargetEntityTypeId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [ActionPlanType](#actionplantype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DescriptionText](#descriptiontext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAdHocItemCreationEnabled](#isadhocitemcreationenabled)
- [KQ_Id](#kq_id)
- [KQ_TargetEntityTypeId](#kq_targetentitytypeid)
- [Name](#name)
- [ShouldShowOnLearnerPortal](#shouldshowonlearnerportal)
- [Status](#status)
- [TargetEntityTypeId](#targetentitytypeid)
- [TargetEntityTypeObject](#targetentitytypeobject)
- [UniqueNameText](#uniquenametext)

### ActionPlanType

- **Field API Name:** `ssot__ActionPlanType__c`
- **Data Type:** TEXT
- **Description:** The type of the Action Plan Template.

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

### DescriptionText

- **Field API Name:** `ssot__DescriptionText__c`
- **Data Type:** TEXT
- **Description:** The description of the Action Plan Template.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ActionPlanTemplate record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAdHocItemCreationEnabled

- **Field API Name:** `ssot__IsAdHocItemCreationEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** Whether users can add tasks or other items to generated action plans (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_TargetEntityTypeId

- **Field API Name:** `KQ_TargetEntityTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TargetEntityTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Action Plan Template.

### ShouldShowOnLearnerPortal

- **Field API Name:** `ssot__ShouldShowOnLearnerPortal__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Action Plan Template is shown on the learner portal (true) or not (false).

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the Action Plan Template.

### TargetEntityTypeId

- **Field API Name:** `ssot__TargetEntityTypeId__c`
- **Data Type:** TEXT
- **Description:** The parent object the Action Plan Template relates to.

### TargetEntityTypeObject

- **Field API Name:** `ssot__TargetEntityTypeObject__c`
- **Data Type:** TEXT
- **Description:** The parent object's object the Action Plan Template relates to.

### UniqueNameText

- **Field API Name:** `ssot__UniqueNameText__c`
- **Data Type:** TEXT
- **Description:** The unique name for the Action Plan Template. This field is unique within your organization.
