---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d3f35a3c93d2605c5aef083b2e262e7535aa00a1a84568297f1b2ae31c67d97
title: Party Interest Tag DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyinteresttagdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyinteresttagdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5214efcb6c3b6cd1841f1bea4b700098fab4366c7122b3b411f4ecec36746a42
products:
  - Data 360
---
# Party Interest Tag DMO

## Object Properties

**Object API Name:** `ssot__PartyInterestTag__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **InterestTagDefinitionId** has a FOREIGNKEY relationship with the [Interest Tag Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-interesttagdefinitiondmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InterestTagDefinitionId](#interesttagdefinitionid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_InterestTagDefinitionId](#kq_interesttagdefinitionid)
- [KQ_PartyId](#kq_partyid)
- [Name](#name)
- [PartyId](#partyid)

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
- **Description:** Description of the Party Interest Tag.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PartyInterestTag record. Maximum size is 15 characters.

### InterestTagDefinitionId

- **Field API Name:** `ssot__InterestTagDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related Interest Tag Definition.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InterestTagDefinitionId

- **Field API Name:** `KQ_InterestTagDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InterestTagDefinitionId

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Party Interest Tag.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related party.
