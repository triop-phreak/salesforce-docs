---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d56f7ef813b64368ceb022e51256a1fb5f6e43b9a556d98b01a03b07788e75e
title: Action Plan Template Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-actionplantemplateitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplantemplateitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f965fcfeb1ee6ed304d505062227f4c789fae96204dbe7b031b1b65e1a99ac68
products:
  - Data 360
---
# Action Plan Template Item DMO

## Object Properties

**Object API Name:** `ssot__ActionPlanTemplateItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ItemEntityTypeId** has a FOREIGNKEY relationship with the [Application Task DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationtaskdmo-dmo.md) `Id` field.
- **ActionPlanTemplateVersionId** has a FOREIGNKEY relationship with the [Action Plan Template Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplantemplateversiondmo-dmo.md) `Id` field.


## Fields

- [ActionPlanTemplateVersionId](#actionplantemplateversionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayOrderNumber](#displayordernumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsRequired](#isrequired)
- [ItemEntityTypeId](#itementitytypeid)
- [ItemEntityTypeObject](#itementitytypeobject)
- [KQ_ActionPlanTemplateVersionId](#kq_actionplantemplateversionid)
- [KQ_Id](#kq_id)
- [KQ_ItemEntityTypeId](#kq_itementitytypeid)
- [Name](#name)
- [UniqueNameText](#uniquenametext)

### ActionPlanTemplateVersionId

- **Field API Name:** `ssot__ActionPlanTemplateVersionId__c`
- **Data Type:** TEXT
- **Description:** The version of the Action Plan Template this item is for.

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

### DisplayOrderNumber

- **Field API Name:** `ssot__DisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** The order this item is displayed in within the Action Plan Template Version.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ActionPlanTemplateItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the task created from the template item is active (true) or not (false).

### IsRequired

- **Field API Name:** `ssot__IsRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the task created from the template item is required (true) or not (false).

### ItemEntityTypeId

- **Field API Name:** `ssot__ItemEntityTypeId__c`
- **Data Type:** TEXT
- **Description:** The type of the Item Entity for the Action Plan Template.

### ItemEntityTypeObject

- **Field API Name:** `ssot__ItemEntityTypeObject__c`
- **Data Type:** TEXT
- **Description:** The type object of the Action Plan Template Item Entity.

### KQ_ActionPlanTemplateVersionId

- **Field API Name:** `KQ_ActionPlanTemplateVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionPlanTemplateVersionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ItemEntityTypeId

- **Field API Name:** `KQ_ItemEntityTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ItemEntityTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Action Plan Template Item.

### UniqueNameText

- **Field API Name:** `ssot__UniqueNameText__c`
- **Data Type:** TEXT
- **Description:** The unique name for the Action Plan Template Item.
