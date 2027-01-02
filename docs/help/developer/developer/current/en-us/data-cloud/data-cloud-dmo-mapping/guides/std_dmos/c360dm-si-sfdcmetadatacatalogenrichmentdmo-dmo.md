---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc1d7459791812f27c648eb5bbe07b71e7e86d881d479d8b3e468ff9e7ca6cb3
title: Sfdc Metadata Catalog Enrichment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sfdcmetadatacatalogenrichmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sfdcmetadatacatalogenrichmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 323a31b451e048e2c9f4c1635c33c7852b8d9d596fe34b48ccddaaf61b90261a
products:
  - Data 360
---
# Sfdc Metadata Catalog Enrichment DMO

Stores enrichment annotations for catalog metadata including AI-generated descriptions, summaries, tag suggestions, and extensible metadata with confidence scoring and provenance tracking.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SfdcMetadataCatalogEnrichment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CatalogMetadataId** has a FOREIGNKEY relationship with the [Sfdc Metadata Catalog DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sfdcmetadatacatalogdmo-dmo.md) `Id` field.


## Fields

- [CatalogMetadataId](#catalogmetadataid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnrichmentIdentifier](#enrichmentidentifier)
- [EnrichmentType](#enrichmenttype)
- [EnrichmentValue](#enrichmentvalue)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JsonAttributes](#jsonattributes)
- [Keywords](#keywords)
- [KQ_CatalogMetadataId](#kq_catalogmetadataid)
- [KQ_Id](#kq_id)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [TenantIdentifier](#tenantidentifier)

### CatalogMetadataId

- **Field API Name:** `CatalogMetadataId__c`
- **Data Type:** TEXT
- **Description:** The catalog metadata record being enriched. Links this enrichment back to the specific asset it annotates.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** Identifier of the user or automated process that created this enrichment record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp when this enrichment was first generated or authored.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnrichmentIdentifier

- **Field API Name:** `EnrichmentIdentifier__c`
- **Data Type:** TEXT
- **Description:** Business identifier for the enrichment definition. Multiple rows may share the same EnrichmentIdentifier if the enrichment targets multiple metadata objects.

### EnrichmentType

- **Field API Name:** `EnrichmentType__c`
- **Data Type:** TEXT
- **Description:** Classification of the enrichment determining how the value should be interpreted and displayed.

### EnrichmentValue

- **Field API Name:** `EnrichmentValue__c`
- **Data Type:** TEXT
- **Description:** The enrichment content. Format depends on EnrichmentType — may be plain text, JSON, or a structured payload.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique row identifier for the enrichment record. Each enrichment instance gets a distinct identifier regardless of the target metadata object.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JsonAttributes

- **Field API Name:** `JsonAttributes__c`
- **Data Type:** TEXT
- **Description:** Extensible JSON bag for additional enrichment metadata such as model version, confidence score, or processing parameters.

### Keywords

- **Field API Name:** `Keywords__c`
- **Data Type:** TEXT
- **Description:** Keywords associated with the enrichment, used to match it to catalog metadata records during search.

### KQ_CatalogMetadataId

- **Field API Name:** `KQ_CatalogMetadataId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CatalogMetadataId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp of the most recent update to this enrichment record.

### TenantIdentifier

- **Field API Name:** `TenantIdentifier__c`
- **Data Type:** TEXT
- **Description:** Tenant identifier for multi-tenant isolation. Scopes all enrichment queries to a single org.
