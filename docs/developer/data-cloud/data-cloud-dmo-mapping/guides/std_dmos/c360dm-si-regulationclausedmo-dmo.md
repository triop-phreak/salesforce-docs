---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 787bfb11095a03ad84ea87ce167022eeec87e66030029b02af5c7d15ba975ec4
title: Regulation Clause DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regulationclausedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationclausedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49a8ddf6ac5ecc7d6c2df1267083711c913fa603dc4ebf64900685c3d229d4a3
products:
  - Data 360
---
# Regulation Clause DMO

## Object Properties

**Object API Name:** `ssot__RegulationClause__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulationId** has a FOREIGNKEY relationship with the [Regulation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationdmo-dmo.md) `Id` field.
- **ParentRegulationClauseId** has a FOREIGNKEY relationship with the [Regulation Clause DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationclausedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParentRegulationClauseId](#kq_parentregulationclauseid)
- [KQ_RegulationId](#kq_regulationid)
- [LastVersionNumber](#lastversionnumber)
- [Name](#name)
- [ParentRegulationClauseId](#parentregulationclauseid)
- [ReferenceDocumentsLinkUrl](#referencedocumentslinkurl)
- [RegulationId](#regulationid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** Notes or observations about the regulation clause.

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
- **Description:** The Description of the regulation clause.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RegulationClause record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentRegulationClauseId

- **Field API Name:** `KQ_ParentRegulationClauseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentRegulationClauseId

### KQ_RegulationId

- **Field API Name:** `KQ_RegulationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulationId

### LastVersionNumber

- **Field API Name:** `ssot__LastVersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of the last regulation Clause version.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the regulation clause.

### ParentRegulationClauseId

- **Field API Name:** `ssot__ParentRegulationClauseId__c`
- **Data Type:** TEXT
- **Description:** The parent regulation clause associated with the regulation clause.

### ReferenceDocumentsLinkUrl

- **Field API Name:** `ssot__ReferenceDocumentsLinkUrl__c`
- **Data Type:** TEXT
- **Description:** The links to official texts and relevant documents, such as regulatory texts, guidance documents, interpretations or official communications from regulatory authorities.

### RegulationId

- **Field API Name:** `ssot__RegulationId__c`
- **Data Type:** TEXT
- **Description:** The regulation associated with the regulation clause.
