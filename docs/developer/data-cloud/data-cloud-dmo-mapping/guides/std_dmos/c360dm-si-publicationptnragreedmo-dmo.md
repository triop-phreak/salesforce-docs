---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b84b11653698dc526a12e804f829a4a3ec2ca81ea424a4f48930d3b1dd0b4b2
title: Publication Ptnr Agree DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-publicationptnragreedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationptnragreedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee16061faffa8de5d4eda22e380a52ef64c48db9e8577c0bf448a029fde16d83
products:
  - Data 360
---
# Publication Ptnr Agree DMO

Represents a Publication Partnership Agreement record. Associates a publication with a related partnership agreement.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PublicationPtnrAgreeDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PublicationId** has a FOREIGNKEY relationship with the [Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationdmo-dmo.md) `Id` field.
- **PartnershipAgreementId** has a FOREIGNKEY relationship with the [Partnership Agreement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partnershipagreementdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PartnershipAgreementId](#kq_partnershipagreementid)
- [KQ_PublicationId](#kq_publicationid)
- [PartnershipAgreementId](#partnershipagreementid)
- [PublicationId](#publicationid)
- [PublicationPtnrAgreeName](#publicationptnragreename)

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

### KQ_PartnershipAgreementId

- **Field API Name:** `std__KQ_PartnershipAgreementId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_PublicationId

- **Field API Name:** `std__KQ_PublicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PartnershipAgreementId

- **Field API Name:** `std__PartnershipAgreementId__c`
- **Data Type:** TEXT
- **Description:** The partnership agreement related to the publication partnership agreement.

### PublicationId

- **Field API Name:** `std__PublicationId__c`
- **Data Type:** TEXT
- **Description:** The publication related to the publication partnership agreement.

### PublicationPtnrAgreeName

- **Field API Name:** `std__PublicationPtnrAgreeName__c`
- **Data Type:** TEXT
- **Description:** The name of the publication partnership agreement.
