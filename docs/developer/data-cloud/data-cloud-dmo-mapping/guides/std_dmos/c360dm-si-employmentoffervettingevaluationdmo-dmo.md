---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbe94c5e1886739bcd42f9d0c9f9ed8a7eb2dd108459c037edc0f1e4dd6defe8
title: Employment Offer Vetting Evaluation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-employmentoffervettingevaluationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employmentoffervettingevaluationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10d1ec7b1121c4921df9e1f815b1866b76465ec0cb9a88f29e7ddfc6e5c78491
products:
  - Data 360
---
# Employment Offer Vetting Evaluation DMO

## Object Properties

**Object API Name:** `ssot__EmploymentOfferVettingEvaluation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **VettingEvaluationId** has a FOREIGNKEY relationship with the [Vetting Evaluation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vettingevaluationdmo-dmo.md) `Id` field.
- **EmploymentOfferId** has a FOREIGNKEY relationship with the [Employment Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employmentofferdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmploymentOfferId](#employmentofferid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EmploymentOfferId](#kq_employmentofferid)
- [KQ_Id](#kq_id)
- [KQ_VettingEvaluationId](#kq_vettingevaluationid)
- [Name](#name)
- [VettingEvaluationId](#vettingevaluationid)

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

### EmploymentOfferId

- **Field API Name:** `ssot__EmploymentOfferId__c`
- **Data Type:** TEXT
- **Description:** The employment offer associated with the employment offer vetting evaluation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EmploymentOfferVettingEvaluation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EmploymentOfferId

- **Field API Name:** `KQ_EmploymentOfferId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmploymentOfferId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_VettingEvaluationId

- **Field API Name:** `KQ_VettingEvaluationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VettingEvaluationId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the employment offer vetting evaluation.

### VettingEvaluationId

- **Field API Name:** `ssot__VettingEvaluationId__c`
- **Data Type:** TEXT
- **Description:** The vetting evaluation associated with the employment offer vetting evaluation.
