---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05935197d96a6743755f529a7cf8904a3597d954b8122c1067ed8446faa997b5
title: Document Clause DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-documentclausedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-documentclausedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ec82d1edbb1199de38592a238446fa2239f86bd257d55a89794c0cf3f77411e
products:
  - Data 360
---
# Document Clause DMO

## Object Properties

**Object API Name:** `ssot__DocumentClause__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DocumentClauseSetId** has a FOREIGNKEY relationship with the [Document Clause Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-documentclausesetdmo-dmo.md) `Id` field.
- **ContentDocumentId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.


## Fields

- [BusinessUnitName](#businessunitname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentDocumentId](#contentdocumentid)
- [ContentText](#contenttext)
- [Country](#country)
- [DataSource](#datasource)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DocumentClauseSetId](#documentclausesetid)
- [Format](#format)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAlternateClause](#isalternateclause)
- [KQ_ContentDocumentId](#kq_contentdocumentid)
- [KQ_DocumentClauseSetId](#kq_documentclausesetid)
- [KQ_Id](#kq_id)
- [Language](#language)
- [Name](#name)
- [OrganizationId](#organizationid)
- [OwnerId](#ownerid)
- [OwnerReferenceObject](#ownerreferenceobject)
- [Region](#region)
- [ReportingYearName](#reportingyearname)
- [Status](#status)
- [ValidEndDate](#validenddate)
- [ValidStartDate](#validstartdate)
- [VersionNumber](#versionnumber)

### BusinessUnitName

- **Field API Name:** `ssot__BusinessUnitName__c`
- **Data Type:** TEXT
- **Description:** The business unit relevant to the document clause.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentDocumentId

- **Field API Name:** `ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** The Clause Content Document associated with the Document Clause.

### ContentText

- **Field API Name:** `ssot__ContentText__c`
- **Data Type:** TEXT
- **Description:** The HTML content of the document clause.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** The country relevant to the document clause.

### DataSource

- **Field API Name:** `DataSource__c`
- **Data Type:** TEXT
- **Description:** Specifies where the data was sourced from.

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
- **Description:** The summary of the document clause.

### DocumentClauseSetId

- **Field API Name:** `ssot__DocumentClauseSetId__c`
- **Data Type:** TEXT
- **Description:** The Clause Set associated with the Document Clause.

### Format

- **Field API Name:** `ssot__Format__c`
- **Data Type:** TEXT
- **Description:** The format for the clause such as Rich Text, Rich Text, MS 365, Google Docs, Quip.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DocumentClause record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAlternateClause

- **Field API Name:** `ssot__IsAlternateClause__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this is Main or alternate.

### KQ_ContentDocumentId

- **Field API Name:** `KQ_ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentDocumentId

### KQ_DocumentClauseSetId

- **Field API Name:** `KQ_DocumentClauseSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DocumentClauseSetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Language

- **Field API Name:** `ssot__Language__c`
- **Data Type:** TEXT
- **Description:** The language of the document clause.Ex-English, Spanish, French, German.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the document template clause.

### OrganizationId

- **Field API Name:** `ssot__OrganizationId__c`
- **Data Type:** TEXT
- **Description:** The organization relevant to the document clause.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** Owner of that particular clause.

### OwnerReferenceObject

- **Field API Name:** `ssot__OwnerReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Owner of that particular clause.

### Region

- **Field API Name:** `ssot__Region__c`
- **Data Type:** TEXT
- **Description:** The region relevant to the document clause.

### ReportingYearName

- **Field API Name:** `ssot__ReportingYearName__c`
- **Data Type:** TEXT
- **Description:** The reporting year applicable for the document clause.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the clause such as Draft, Active, Archived, Requested.

### ValidEndDate

- **Field API Name:** `ssot__ValidEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the document clause becomes invalid.

### ValidStartDate

- **Field API Name:** `ssot__ValidStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the document clause becomes valid.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The version number of the document clause.
