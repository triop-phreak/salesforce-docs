---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bad48272c97f3ad3a84fc0998451a0391378e1e707cfcc4fd0acaf84e07c3aeb
title: Research Study Candidate DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-researchstudycandidatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudycandidatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37bd458a7d31430ee98447b3d274ff038952a070b79b45820c5b67427a658647
products:
  - Data 360
---
# Research Study Candidate DMO

## Object Properties

**Object API Name:** `ssot__ResearchStudyCandidate__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ResearchStudyId** has a FOREIGNKEY relationship with the [Research Study DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudydmo-dmo.md) `Id` field.
- **CareProgramSiteId** has a FOREIGNKEY relationship with the [Care Program Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramsitedmo-dmo.md) `Id` field.
- **CandidateId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [CandidateId](#candidateid)
- [CareProgramSiteId](#careprogramsiteid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DropoutProbabilityScoreNumber](#dropoutprobabilityscorenumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CandidateId](#kq_candidateid)
- [KQ_CareProgramSiteId](#kq_careprogramsiteid)
- [KQ_Id](#kq_id)
- [KQ_ResearchStudyId](#kq_researchstudyid)
- [Name](#name)
- [ResearchStudyId](#researchstudyid)
- [SourceType](#sourcetype)
- [Status](#status)

### CandidateId

- **Field API Name:** `ssot__CandidateId__c`
- **Data Type:** TEXT
- **Description:** The candidate of the research study.

### CareProgramSiteId

- **Field API Name:** `ssot__CareProgramSiteId__c`
- **Data Type:** TEXT
- **Description:** The location where the study happens.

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

### DropoutProbabilityScoreNumber

- **Field API Name:** `ssot__DropoutProbabilityScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** The predicted score for potential candidate dropouts during the research study.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ResearchStudyCandidate record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CandidateId

- **Field API Name:** `KQ_CandidateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CandidateId

### KQ_CareProgramSiteId

- **Field API Name:** `KQ_CareProgramSiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramSiteId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ResearchStudyId

- **Field API Name:** `KQ_ResearchStudyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ResearchStudyId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Research Study Candidate.

### ResearchStudyId

- **Field API Name:** `ssot__ResearchStudyId__c`
- **Data Type:** TEXT
- **Description:** The research study that the Candidate is a part of.

### SourceType

- **Field API Name:** `ssot__SourceType__c`
- **Data Type:** TEXT
- **Description:** The type of source from where the information about the candidate is obtained.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the research study candidate, like Draft|Active|Retired|Unknown.
