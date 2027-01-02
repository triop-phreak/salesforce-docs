---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fe687176d18248d26a90375dc2e84cf25a2c87360064685ba5ddd2c531cb379
title: Educational Info Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-educationalinforequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-educationalinforequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d479fe25f40db66a44ae2186ba87d76ba4d383c41f3cda158f1ca2c6923ff821
products:
  - Data 360
---
# Educational Info Request DMO

## Object Properties

**Object API Name:** `ssot__EducationalInfoRequest__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **AcademicDurationId** has a FOREIGNKEY relationship with the [Academic Year DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academicyeardmo-dmo.md) `Id` field.
- **AcademicDurationId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **RequesterId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **Opportunity** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **Learning** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.


## Fields

- [AcademicDurationId](#academicdurationid)
- [AcademicDurationObject](#academicdurationobject)
- [CaseId](#caseid)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicDurationId](#kq_academicdurationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [KQ_Learning](#kq_learning)
- [KQ_Opportunity](#kq_opportunity)
- [KQ_RequesterId](#kq_requesterid)
- [Learning](#learning)
- [Name](#name)
- [Opportunity](#opportunity)
- [RequesterId](#requesterid)
- [SubCategory](#subcategory)

### AcademicDurationId

- **Field API Name:** `ssot__AcademicDurationId__c`
- **Data Type:** TEXT
- **Description:** The Academic Term or Academic Year that's associated with the Educational Info Request.

### AcademicDurationObject

- **Field API Name:** `ssot__AcademicDurationObject__c`
- **Data Type:** TEXT
- **Description:** The object that's  associated with the Academic Duration.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The Case that's associated with the Educational Info Request.

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** The category for which the Educational Info Request is raised.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EducationalInfoRequest record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AcademicDurationId

- **Field API Name:** `KQ_AcademicDurationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicDurationId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_Learning

- **Field API Name:** `KQ_Learning__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Learning

### KQ_Opportunity

- **Field API Name:** `KQ_Opportunity__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Opportunity

### KQ_RequesterId

- **Field API Name:** `KQ_RequesterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequesterId

### Learning

- **Field API Name:** `ssot__Learning__c`
- **Data Type:** TEXT
- **Description:** The Learning that's associated with the Educational Info Request.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Educational Info Request.

### Opportunity

- **Field API Name:** `ssot__Opportunity__c`
- **Data Type:** TEXT
- **Description:** The Opportunity associated with the Educational Info Request.

### RequesterId

- **Field API Name:** `ssot__RequesterId__c`
- **Data Type:** TEXT
- **Description:** The account of the person who is associated with the Educational Information Request.

### SubCategory

- **Field API Name:** `ssot__SubCategory__c`
- **Data Type:** TEXT
- **Description:** The subcategory for which the Educational Info Request is raised.
