---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 279308b7169aad47a514ce575098ed7482144a04a2597690347940872421233a
title: Generated Operation Plan Step DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-generatedoperationplanstepdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-generatedoperationplanstepdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f161b89df919dd0ec70bc9ed29e2d225e8b23e0b383cebf90011162e9302cf2f
products:
  - Data 360
---
# Generated Operation Plan Step DMO

## Object Properties

**Object API Name:** `ssot__GeneratedOperationPlanStep__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GeneratedOperationPlanId** has a FOREIGNKEY relationship with the [Generated Operation Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-generatedoperationplandmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GeneratedOperationPlanId](#generatedoperationplanid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GeneratedOperationPlanId](#kq_generatedoperationplanid)
- [KQ_Id](#kq_id)
- [RelatedActionName](#relatedactionname)
- [RelatedActionReferenceId](#relatedactionreferenceid)
- [RelatedActionReferenceObject](#relatedactionreferenceobject)
- [StepSummaryText](#stepsummarytext)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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

### GeneratedOperationPlanId

- **Field API Name:** `ssot__GeneratedOperationPlanId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent operation plan.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GeneratedOperationPlanStep record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GeneratedOperationPlanId

- **Field API Name:** `KQ_GeneratedOperationPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GeneratedOperationPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RelatedActionName

- **Field API Name:** `ssot__RelatedActionName__c`
- **Data Type:** TEXT
- **Description:** Name of the function.

### RelatedActionReferenceId

- **Field API Name:** `ssot__RelatedActionReferenceId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related function definition. For example, GenAI function or Task.

### RelatedActionReferenceObject

- **Field API Name:** `ssot__RelatedActionReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Name of the reference action object. For example, Task.

### StepSummaryText

- **Field API Name:** `ssot__StepSummaryText__c`
- **Data Type:** TEXT
- **Description:** Human Readable Step to display on service plan UI.
