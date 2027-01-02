---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49ee4ff844821d4a49f02bf44dd4828b94a9a946882423e79c0814861fc45fbf
title: Sfdc Metadata Catalog DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sfdcmetadatacatalogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sfdcmetadatacatalogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8e791b5f68a293ae431156d3efca460d2fc98a11d1eb31c3e250a8e5c944ee1
products:
  - Data 360
---
# Sfdc Metadata Catalog DMO

Stores unified catalog metadata entries for various asset types including SObjects, Lightning bundles, and permission sets with hierarchical relationships and versioning support.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SfdcMetadataCatalog_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentId** has a FOREIGNKEY relationship with the [Sfdc Metadata Catalog DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sfdcmetadatacatalogdmo-dmo.md) `Id` field.


## Fields

- [ApiName](#apiname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JsonAttributes](#jsonattributes)
- [KQ_Id](#kq_id)
- [KQ_ParentId](#kq_parentid)
- [Label](#label)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [Metadata](#metadata)
- [MetadataSummary](#metadatasummary)
- [MetadataType](#metadatatype)
- [ParentId](#parentid)
- [ParentMetadataType](#parentmetadatatype)
- [SubType](#subtype)
- [Tags](#tags)
- [TenantIdentifier](#tenantidentifier)
- [TimestampVersion](#timestampversion)

### ApiName

- **Field API Name:** `ApiName__c`
- **Data Type:** TEXT
- **Description:** Stores the developer-facing API name used for programmatic access and tooling display.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** Stores the identifier of the user or system process that created this catalog entry.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Stores the timestamp when this catalog entry was first created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Stores the human-readable description of the cataloged asset, which may be author-provided or AI-generated.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Stores the unique identifier for this catalog entry.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JsonAttributes

- **Field API Name:** `JsonAttributes__c`
- **Data Type:** TEXT
- **Description:** Stores additional metadata in JSON format for attributes that do not warrant dedicated fields.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentId

- **Field API Name:** `KQ_ParentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentId

### Label

- **Field API Name:** `Label__c`
- **Data Type:** TEXT
- **Description:** Stores the display label shown in user interfaces, distinct from the developer-facing API name.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Stores the timestamp of the most recent modification to this catalog entry.

### Metadata

- **Field API Name:** `Metadata__c`
- **Data Type:** TEXT
- **Description:** Stores an identifier of a metadata that is unique across an org.

### MetadataSummary

- **Field API Name:** `MetadataSummary__c`
- **Data Type:** TEXT
- **Description:** Stores an AI-generated or curated summary used for search indexing and quick preview displays.

### MetadataType

- **Field API Name:** `MetadataType__c`
- **Data Type:** TEXT
- **Description:** Specifies the primary classification of the cataloged asset (e.g., SObject, BlockTypeBundle, PermissionSet).

### ParentId

- **Field API Name:** `ParentId__c`
- **Data Type:** TEXT
- **Description:** The ID of the parent catalog entry for hierarchical relationships.

### ParentMetadataType

- **Field API Name:** `ParentMetadataType__c`
- **Data Type:** TEXT
- **Description:** Specifies the metadata type of the parent record, enabling efficient filtering without joins.

### SubType

- **Field API Name:** `SubType__c`
- **Data Type:** TEXT
- **Description:** Specifies the secondary classification within the metadata type for finer categorization (e.g., StandardData, CustomData).

### Tags

- **Field API Name:** `Tags__c`
- **Data Type:** TEXT
- **Description:** Stores categorization tags in JSON array format for search, filtering, and governance classification.

### TenantIdentifier

- **Field API Name:** `TenantIdentifier__c`
- **Data Type:** TEXT
- **Description:** Stores the organization identifier that isolates this catalog entry within a multi-tenant environment.

### TimestampVersion

- **Field API Name:** `TimestampVersion__c`
- **Data Type:** DATETIME
- **Description:** Stores the version timestamp used for conflict resolution during metadata synchronization.
