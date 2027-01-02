---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ea548e45fa88d9f20ab755976af07d1c04574fdb71510e79e4543695c3cdf77
title: Case Proceeding DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caseproceedingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3087c24cdca944d88f34c11fe736db841dd882890f4ac59b444450757e0766a1
products:
  - Data 360
---
# Case Proceeding DMO

## Object Properties

**Object API Name:** `ssot__CaseProceeding__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **Address** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **RelatedCaseProceeding** has a FOREIGNKEY relationship with the [Case Proceeding DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingdmo-dmo.md) `Id` field.


## Fields

- [Address](#address)
- [Application](#application)
- [CaseFilingDateTime](#casefilingdatetime)
- [CaseId](#caseid)
- [CaseProceedingStatus](#caseproceedingstatus)
- [CaseProceedingSubType](#caseproceedingsubtype)
- [CaseProceedingType](#caseproceedingtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [ExternalCaseIdentifier](#externalcaseidentifier)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Address](#kq_address)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [KQ_RelatedCaseProceeding](#kq_relatedcaseproceeding)
- [RelatedCaseProceeding](#relatedcaseproceeding)
- [StartDateTime](#startdatetime)

### Address

- **Field API Name:** `ssot__Address__c`
- **Data Type:** TEXT
- **Description:** The location address where the case proceeding is being conducted.

### Application

- **Field API Name:** `ssot__Application__c`
- **Data Type:** TEXT
- **Description:** The business license application or an individual application associated with the case proceeding.

### CaseFilingDateTime

- **Field API Name:** `ssot__CaseFilingDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the legal or administrative proceedings are filed, such as in a court of law.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The status of the case proceeding.

### CaseProceedingStatus

- **Field API Name:** `ssot__CaseProceedingStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the case proceeding. For example, Planned, Completed.

### CaseProceedingSubType

- **Field API Name:** `ssot__CaseProceedingSubType__c`
- **Data Type:** TEXT
- **Description:** The subtype of the case proceeding. For example, Disposition, Review Hearing, Appeal.

### CaseProceedingType

- **Field API Name:** `ssot__CaseProceedingType__c`
- **Data Type:** TEXT
- **Description:** The type of case proceeding. For example, Court Action, Board Proceeding, Mediation, Warrant Request.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the case proceeding.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the case proceeding ended.

### ExternalCaseIdentifier

- **Field API Name:** `ssot__ExternalCaseIdentifier__c`
- **Data Type:** TEXT
- **Description:** The date and time when the case was filed in the court.

### ExternalIdentifier

- **Field API Name:** `ssot__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the related case in an external system.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this CaseProceeding record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Address

- **Field API Name:** `KQ_Address__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Address

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedCaseProceeding

- **Field API Name:** `KQ_RelatedCaseProceeding__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedCaseProceeding

### RelatedCaseProceeding

- **Field API Name:** `ssot__RelatedCaseProceeding__c`
- **Data Type:** TEXT
- **Description:** The relationship between another case proceeding to this case proceeding.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the case proceeding started.
