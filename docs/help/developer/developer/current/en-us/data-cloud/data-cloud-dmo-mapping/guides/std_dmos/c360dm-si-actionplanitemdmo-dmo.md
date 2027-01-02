---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60fac29c3e74724862c40bf1148a311bac4153b043bf0f31f459a3cecb4144d0
title: Action Plan Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-actionplanitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplanitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8e03d364fee4a51bb57c0dee1169e66b69361b31a6bcaec54bc604c0d88f966
products:
  - Data 360
---
# Action Plan Item DMO

## Object Properties

**Object API Name:** `ssot__ActionPlanItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TargetId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Application Review DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationreviewdmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Application Decision DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdecisiondmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ItemId** has a FOREIGNKEY relationship with the [Application Task DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationtaskdmo-dmo.md) `Id` field.
- **ItemId** has a FOREIGNKEY relationship with the [Task DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taskdmo-dmo.md) `Id` field.
- **ActionPlanTemplateItemId** has a FOREIGNKEY relationship with the [Action Plan Template Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplantemplateitemdmo-dmo.md) `Id` field.
- **ActionPlanId** has a FOREIGNKEY relationship with the [Action Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplandmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Saved Application Reference DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-savedapplicationreferencedmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Program Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [ActionPlanId](#actionplanid)
- [ActionPlanTemplateItemId](#actionplantemplateitemid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DependencyStatus](#dependencystatus)
- [DisplayOrderNumber](#displayordernumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRequired](#isrequired)
- [ItemId](#itemid)
- [ItemObject](#itemobject)
- [ItemState](#itemstate)
- [KQ_ActionPlanId](#kq_actionplanid)
- [KQ_ActionPlanTemplateItemId](#kq_actionplantemplateitemid)
- [KQ_Id](#kq_id)
- [KQ_ItemId](#kq_itemid)
- [KQ_TargetId](#kq_targetid)
- [Name](#name)
- [TargetId](#targetid)
- [TargetObject](#targetobject)

### ActionPlanId

- **Field API Name:** `ssot__ActionPlanId__c`
- **Data Type:** TEXT
- **Description:** The action plan this item belongs to.

### ActionPlanTemplateItemId

- **Field API Name:** `ssot__ActionPlanTemplateItemId__c`
- **Data Type:** TEXT
- **Description:** The action plan template item that this item was created from.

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

### DependencyStatus

- **Field API Name:** `ssot__DependencyStatus__c`
- **Data Type:** TEXT
- **Description:** The dependency status of the action plan item.

### DisplayOrderNumber

- **Field API Name:** `ssot__DisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** The Order to display the task in.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the ActionPlanItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRequired

- **Field API Name:** `ssot__IsRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Action Plan Item is required (true) or not (false).

### ItemId

- **Field API Name:** `ssot__ItemId__c`
- **Data Type:** TEXT
- **Description:** The task created by the Action Plan Item.

### ItemObject

- **Field API Name:** `ssot__ItemObject__c`
- **Data Type:** TEXT
- **Description:** The object of the task created by the Action Plan Item.

### ItemState

- **Field API Name:** `ssot__ItemState__c`
- **Data Type:** TEXT
- **Description:** The work state of the Action Plan Item.

### KQ_ActionPlanId

- **Field API Name:** `KQ_ActionPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionPlanId

### KQ_ActionPlanTemplateItemId

- **Field API Name:** `KQ_ActionPlanTemplateItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionPlanTemplateItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ItemId

- **Field API Name:** `KQ_ItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ItemId

### KQ_TargetId

- **Field API Name:** `KQ_TargetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TargetId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Action Plan Item.

### TargetId

- **Field API Name:** `ssot__TargetId__c`
- **Data Type:** TEXT
- **Description:** The target of the Action Plan Item.

### TargetObject

- **Field API Name:** `ssot__TargetObject__c`
- **Data Type:** TEXT
- **Description:** The target object of the Action Plan Item.
