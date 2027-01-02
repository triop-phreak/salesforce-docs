---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7219171a8efec1759d8d82c990122d4bf9ae042a001c0fa40467744875cb002
title: Publication Ctrb Affl DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-publicationctrbaffldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationctrbaffldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fb53400911aac94806e3e7ecd124f68917d501bd056d2ed9a65603768cc686a
products:
  - Data 360
---
# Publication Ctrb Affl DMO

Represents a junction between a publication contributor and an affiliated organization, capturing the institution or department associated with the contributor for a specific publication.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PublicationCtrbAfflDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PublicationContributorId** has a FOREIGNKEY relationship with the [Publication Contributor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationcontributordmo-dmo.md) `Id` field.
- **DepartmentId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **InstitutionId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AffiliationAccountName](#affiliationaccountname)
- [AffiliationInformationText](#affiliationinformationtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DepartmentId](#departmentid)
- [Id](#id)
- [InstitutionId](#institutionid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DepartmentId](#kq_departmentid)
- [KQ_Id](#kq_id)
- [KQ_InstitutionId](#kq_institutionid)
- [KQ_PublicationContributorId](#kq_publicationcontributorid)
- [PublicationContributorId](#publicationcontributorid)
- [PublicationCtrbAfflName](#publicationctrbafflname)

### AffiliationAccountName

- **Field API Name:** `std__AffiliationAccountName__c`
- **Data Type:** TEXT
- **Description:** The name of the affiliated organization.

### AffiliationInformationText

- **Field API Name:** `std__AffiliationInformationText__c`
- **Data Type:** TEXT
- **Description:** The contributor's complete affiliation details, including the department, division, institution, city, state or province, and country.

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

### DepartmentId

- **Field API Name:** `std__DepartmentId__c`
- **Data Type:** TEXT
- **Description:** The department associated with the publication contributor affiliation.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InstitutionId

- **Field API Name:** `std__InstitutionId__c`
- **Data Type:** TEXT
- **Description:** The institution or organization associated with the publication contributor affiliation.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DepartmentId

- **Field API Name:** `std__KQ_DepartmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_InstitutionId

- **Field API Name:** `std__KQ_InstitutionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_PublicationContributorId

- **Field API Name:** `std__KQ_PublicationContributorId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PublicationContributorId

- **Field API Name:** `std__PublicationContributorId__c`
- **Data Type:** TEXT
- **Description:** The publication contributor associated with the publication contributor affiliation.

### PublicationCtrbAfflName

- **Field API Name:** `std__PublicationCtrbAfflName__c`
- **Data Type:** TEXT
- **Description:** The name of the publication contributor affiliation.
