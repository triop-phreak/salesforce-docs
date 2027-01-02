---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a283b0d88c422f99b7937c87c89a2728bc8dc8aaba25a8f4172ac9060d89918a
title: Publication Rsrch Study DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-publicationrsrchstudydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationrsrchstudydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c36b1f6689d970264954d05e554ea91beea73db95513591af055d3d899fbcdf6
products:
  - Data 360
---
# Publication Rsrch Study DMO

Represents a junction between a publication and a research study. Each publication traces back to all of the studies that generate its data, and each study traces forward to all the publications that report its findings.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PublicationRsrchStudyDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PublicationId** has a FOREIGNKEY relationship with the [Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationdmo-dmo.md) `Id` field.
- **ResearchStudyId** has a FOREIGNKEY relationship with the [Research Study DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PublicationId](#kq_publicationid)
- [KQ_ResearchStudyId](#kq_researchstudyid)
- [PublicationId](#publicationid)
- [PublicationRsrchStudyName](#publicationrsrchstudyname)
- [ResearchStudyId](#researchstudyid)

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_PublicationId

- **Field API Name:** `std__KQ_PublicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ResearchStudyId

- **Field API Name:** `std__KQ_ResearchStudyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PublicationId

- **Field API Name:** `std__PublicationId__c`
- **Data Type:** TEXT
- **Description:** The publication associated with the publication research study.

### PublicationRsrchStudyName

- **Field API Name:** `std__PublicationRsrchStudyName__c`
- **Data Type:** TEXT
- **Description:** The name of the publication research study.

### ResearchStudyId

- **Field API Name:** `std__ResearchStudyId__c`
- **Data Type:** TEXT
- **Description:** The research study associated with the publication research study.
