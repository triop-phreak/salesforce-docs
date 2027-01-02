---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49e5ad135aa18363e6f1a53e66a655c330f480e7d1260d468b23faae8f4ebb6f
title: Content Link DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contentlinkdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentlinkdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a7a191250950ee4c37ce8f3c305f2aa64a4f119473d393e8183d252c41f6490
products:
  - Data 360
---
# Content Link DMO

Represents a reference object with information about its content source.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ContentLink_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceObjectId** has a FOREIGNKEY relationship with the [Disclosure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosuredmo-dmo.md) `Id` field.
- **ReferenceObjectId** has a FOREIGNKEY relationship with the [Document Clause DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-documentclausedmo-dmo.md) `Id` field.
- **ReferenceObjectId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.
- **ReferenceObjectId** has a FOREIGNKEY relationship with the [Info Library External Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-infolibraryexternaldocumentdmo-dmo.md) `Id` field.
- **ContentSourceId** has a FOREIGNKEY relationship with the [Content Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentsourcedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentLinkName](#contentlinkname)
- [ContentSourceId](#contentsourceid)
- [ContentSourceType](#contentsourcetype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastCntntUpdateDateTime](#lastcntntupdatedatetime)
- [ReferenceObjectId](#referenceobjectid)
- [Status](#status)
- [UpdatedContentTxt](#updatedcontenttxt)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentLinkName

- **Field API Name:** `ContentLinkName__c`
- **Data Type:** TEXT
- **Description:** The name of the content link record.

### ContentSourceId

- **Field API Name:** `ContentSourceId__c`
- **Data Type:** TEXT
- **Description:** The content source associated with the content link. The content source can be a Salesforce record or an OmniStudio Data Mapper.

### ContentSourceType

- **Field API Name:** `ContentSourceType__c`
- **Data Type:** TEXT
- **Description:** The type of content source.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the content link record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastCntntUpdateDateTime

- **Field API Name:** `LastCntntUpdateDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the content was last updated.

### ReferenceObjectId

- **Field API Name:** `ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** The record that the content link references, such as a disclosure, document clause, external document reference, content document, or info library external document.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the content link.

### UpdatedContentTxt

- **Field API Name:** `UpdatedContentTxt__c`
- **Data Type:** TEXT
- **Description:** Information about the most recent content update.
