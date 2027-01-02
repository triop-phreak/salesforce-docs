---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a12241bcbb1fe2cdf93dc2c41e4035bde1e5ab5dc7544d50a40d462bcbfeeb6a
title: Publication Opportunity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-publicationopportunitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationopportunitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e253554cbb7a096f78e800e352f268d43cebcef3b271e15d77d89936c53f8f2e
products:
  - Data 360
---
# Publication Opportunity DMO

Represents a junction between a publication and an opportunity that funds the research behind the publication, where the opportunity is the funding proposal for that research.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PublicationOpportunityDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PublicationId** has a FOREIGNKEY relationship with the [Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationdmo-dmo.md) `Id` field.
- **ProposalId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProposalId](#kq_proposalid)
- [KQ_PublicationId](#kq_publicationid)
- [ProposalId](#proposalid)
- [PublicationId](#publicationid)
- [PublicationOpportunityName](#publicationopportunityname)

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

### KQ_ProposalId

- **Field API Name:** `std__KQ_ProposalId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_PublicationId

- **Field API Name:** `std__KQ_PublicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProposalId

- **Field API Name:** `std__ProposalId__c`
- **Data Type:** TEXT
- **Description:** The opportunity associated with the publication opportunity.

### PublicationId

- **Field API Name:** `std__PublicationId__c`
- **Data Type:** TEXT
- **Description:** The publication associated with the publication opportunity.

### PublicationOpportunityName

- **Field API Name:** `std__PublicationOpportunityName__c`
- **Data Type:** TEXT
- **Description:** The name of the publication opportunity.
