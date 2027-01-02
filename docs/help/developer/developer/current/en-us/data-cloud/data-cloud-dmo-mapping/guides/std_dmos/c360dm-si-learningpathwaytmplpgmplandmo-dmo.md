---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a2f89ffe40c23c57b854fec02feb987e9e5f206c4a3b40208cf45e94f643c2c
title: Learning Pathway Template Program Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningpathwaytmplpgmplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningpathwaytmplpgmplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea2785f4dfc3544171da5a8de272439e921a58d0d53dbbf6148cd56af777f1af
products:
  - Data 360
---
# Learning Pathway Template Program Plan DMO

## Object Properties

**Object API Name:** `ssot__LearningPathwayTmplPgmPlan__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearningProgramPlanId** has a FOREIGNKEY relationship with the [Learning Program Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramplandmo-dmo.md) `Id` field.
- **LearningPathwayTemplateId** has a FOREIGNKEY relationship with the [Learning Pathway Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningpathwaytemplatedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LearningPathwayTemplateId](#kq_learningpathwaytemplateid)
- [KQ_LearningProgramPlanId](#kq_learningprogramplanid)
- [LearningPathwayTemplateId](#learningpathwaytemplateid)
- [LearningProgramPlanId](#learningprogramplanid)
- [Name](#name)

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
- **Description:** Required. A unique, system-generated identifier for this LearningPathwayTmplPgmPlan record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningPathwayTemplateId

- **Field API Name:** `KQ_LearningPathwayTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningPathwayTemplateId

### KQ_LearningProgramPlanId

- **Field API Name:** `KQ_LearningProgramPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramPlanId

### LearningPathwayTemplateId

- **Field API Name:** `ssot__LearningPathwayTemplateId__c`
- **Data Type:** TEXT
- **Description:** The Learning Pathway Template associated with the Learning Program Plan.

### LearningProgramPlanId

- **Field API Name:** `ssot__LearningProgramPlanId__c`
- **Data Type:** TEXT
- **Description:** The Learning Program Plan associated with the Learning Pathway Template.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning Pathway Template Program Plan.
