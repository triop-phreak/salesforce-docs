---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fe6bf329c95f835e59a27d8e36987146bcc7b2b970ccf32d937f20c9788d822
title: Outcome Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-outcomeactivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outcomeactivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac6c418300053e2e1e82bd97eb4781f88a4c0bda14503b973582489b4f318199
products:
  - Data 360
---
# Outcome Activity DMO

## Object Properties

**Object API Name:** `ssot__OutcomeActivity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **OutcomeIntentId** has a FOREIGNKEY relationship with the [Outcome Intent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outcomeintentdmo-dmo.md) `Id` field.
- **GoalDefinitionId** has a FOREIGNKEY relationship with the [Goal Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goaldefinitiondmo-dmo.md) `Id` field.
- **BenefitId** has a FOREIGNKEY relationship with the [Program Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programbenefitdmo-dmo.md) `Id` field.


## Fields

- [BenefitId](#benefitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GoalDefinitionId](#goaldefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitId](#kq_benefitid)
- [KQ_GoalDefinitionId](#kq_goaldefinitionid)
- [KQ_Id](#kq_id)
- [KQ_OutcomeIntentId](#kq_outcomeintentid)
- [KQ_ProgramId](#kq_programid)
- [Name](#name)
- [OutcomeActivityType](#outcomeactivitytype)
- [OutcomeIntentId](#outcomeintentid)
- [ProgramId](#programid)

### BenefitId

- **Field API Name:** `ssot__BenefitId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### GoalDefinitionId

- **Field API Name:** `ssot__GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The goal definition that's associated with the outcome.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OutcomeActivity record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitId

- **Field API Name:** `KQ_BenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitId

### KQ_GoalDefinitionId

- **Field API Name:** `KQ_GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GoalDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OutcomeIntentId

- **Field API Name:** `KQ_OutcomeIntentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OutcomeIntentId

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the outcome activity.

### OutcomeActivityType

- **Field API Name:** `ssot__OutcomeActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of the activity that's associated with the outcome such as program, benefit.

### OutcomeIntentId

- **Field API Name:** `ssot__OutcomeIntentId__c`
- **Data Type:** TEXT
- **Description:** The outcome that's associated with the outcome activity.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program that's associated with the outcome.
