---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a879aaac6114bac29b049d329a6242393dd00b473cd52f7a5475362cad15ac1
title: Care Plan Template Benefit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careplantemplatebenefitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplantemplatebenefitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 414dcfa0966816e443b183f2907ca9264e97e7587b45bbea8b19a6d9910a733b
products:
  - Data 360
---
# Care Plan Template Benefit DMO

## Object Properties

**Object API Name:** `ssot__CarePlanTemplateBenefit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramBenefitId** has a FOREIGNKEY relationship with the [Program Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programbenefitdmo-dmo.md) `Id` field.
- **CarePlanTemplateId** has a FOREIGNKEY relationship with the [Care Plan Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplantemplatedmo-dmo.md) `Id` field.


## Fields

- [CarePlanTemplateBenefitPriority](#careplantemplatebenefitpriority)
- [CarePlanTemplateId](#careplantemplateid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CarePlanTemplateId](#kq_careplantemplateid)
- [KQ_Id](#kq_id)
- [KQ_ProgramBenefitId](#kq_programbenefitid)
- [Name](#name)
- [ProgramBenefitId](#programbenefitid)

### CarePlanTemplateBenefitPriority

- **Field API Name:** `ssot__CarePlanTemplateBenefitPriority__c`
- **Data Type:** TEXT
- **Description:** The priority of the care plan template benefit.

### CarePlanTemplateId

- **Field API Name:** `ssot__CarePlanTemplateId__c`
- **Data Type:** TEXT
- **Description:** The service plan template associated with the care plan template benefit record.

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
- **Description:** A unique, system-generated identifier for this CarePlanTemplateBenefit record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CarePlanTemplateId

- **Field API Name:** `KQ_CarePlanTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanTemplateId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramBenefitId

- **Field API Name:** `KQ_ProgramBenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramBenefitId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the care plan template benefit record.

### ProgramBenefitId

- **Field API Name:** `ssot__ProgramBenefitId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
