---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7586993ccbe0d0144e84c21a70f758e581a925b9a294cf6d1387f0a3d6f2def6
title: Publication Contributor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-publicationcontributordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationcontributordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54e5290237b8c58d71238df8d7702db578e0ea34ca19d6280eabfcc16abc1ab7
products:
  - Data 360
---
# Publication Contributor DMO

Represents a Publication Contributor record. Associates an individual or organization with a publication and captures their role and contribution.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PublicationContributorDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContributorId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ContributorId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ContributorId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ContributorId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PublicationId** has a FOREIGNKEY relationship with the [Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationdmo-dmo.md) `Id` field.


## Fields

- [AuthorSequenceNumber](#authorsequencenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContributorId](#contributorid)
- [ContributorObjectName](#contributorobjectname)
- [ContributorRoleType](#contributorroletype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsEqualContribution](#isequalcontribution)
- [PublicationContributorName](#publicationcontributorname)
- [PublicationId](#publicationid)

### AuthorSequenceNumber

- **Field API Name:** `std__AuthorSequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The position of the contributor in the author list of the publication.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContributorId

- **Field API Name:** `std__ContributorId__c`
- **Data Type:** TEXT
- **Description:** The person or organization related to the publication contributor.

### ContributorObjectName

- **Field API Name:** `std__ContributorObjectName__c`
- **Data Type:** TEXT
- **Description:** The name of the object for the person or organization related to the publication contributor.

### ContributorRoleType

- **Field API Name:** `std__ContributorRoleType__c`
- **Data Type:** TEXT
- **Description:** The role of the contributor in creating the publication.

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

### IsEqualContribution

- **Field API Name:** `std__IsEqualContribution__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the contributor is a co-first or co-lead author who contributes equally to the publication (true) or not (false).

### PublicationContributorName

- **Field API Name:** `std__PublicationContributorName__c`
- **Data Type:** TEXT
- **Description:** The name of the publication contributor.

### PublicationId

- **Field API Name:** `std__PublicationId__c`
- **Data Type:** TEXT
- **Description:** The publication related to the publication contributor.
