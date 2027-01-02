---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ca973e5cd755505370901d3c9ca6b7200270e472579e401d41bc3b73c0bc8f3
title: Metadata Search Record DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-metadatasearchrecorddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-metadatasearchrecorddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 152ee67f7942d0cf9b19e8f6d4a32cc47a0f963a9b9f72d469a2d5e56df0ad4a
products:
  - Data 360
---
# Metadata Search Record DMO

Represents a searchable metadata resource (object, field, or view) in Data Cloud's Metadata Catalogue, used by the Metadata Search Relevance (MSR) feature.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MetadataSearchRecord_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [ApiName](#apiname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DescriptionText](#descriptiontext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JsonAttributesText](#jsonattributestext)
- [KQ_Id](#kq_id)
- [LabelName](#labelname)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [MetadataIdentifier](#metadataidentifier)
- [MetadataSummaryText](#metadatasummarytext)
- [MetadataType](#metadatatype)
- [ParentIdentifier](#parentidentifier)
- [ParentMetadataType](#parentmetadatatype)
- [SemanticApiName](#semanticapiname)
- [SubType](#subtype)
- [TagsList](#tagslist)
- [TenantIdentifier](#tenantidentifier)
- [TimestampVersionDateTime](#timestampversiondatetime)

### ApiName

- **Field API Name:** `ApiName__c`
- **Data Type:** TEXT
- **Description:** API name of the underlying object.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** Creator of the metadata record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the metadata record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DescriptionText

- **Field API Name:** `DescriptionText__c`
- **Data Type:** TEXT
- **Description:** Human-readable description of the metadata resource, used for semantic retrieval.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier used as the primary key for the Metadata Search Record DMO.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JsonAttributesText

- **Field API Name:** `JsonAttributesText__c`
- **Data Type:** TEXT
- **Description:** Additional metadata attributes serialized as JSON.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LabelName

- **Field API Name:** `LabelName__c`
- **Data Type:** TEXT
- **Description:** Display label.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the metadata record was last modified.

### MetadataIdentifier

- **Field API Name:** `MetadataIdentifier__c`
- **Data Type:** TEXT
- **Description:** Raw metadata payload.

### MetadataSummaryText

- **Field API Name:** `MetadataSummaryText__c`
- **Data Type:** TEXT
- **Description:** Searchable summary used for semantic retrieval.

### MetadataType

- **Field API Name:** `MetadataType__c`
- **Data Type:** TEXT
- **Description:** High-level metadata type.

### ParentIdentifier

- **Field API Name:** `ParentIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifier of the parent metadata record, if any.

### ParentMetadataType

- **Field API Name:** `ParentMetadataType__c`
- **Data Type:** TEXT
- **Description:** Metadata type of the parent record.

### SemanticApiName

- **Field API Name:** `SemanticApiName__c`
- **Data Type:** TEXT
- **Description:** Semantic or canonical API name surfaced by MSR.

### SubType

- **Field API Name:** `SubType__c`
- **Data Type:** TEXT
- **Description:** Optional metadata subtype.

### TagsList

- **Field API Name:** `TagsList__c`
- **Data Type:** TEXT
- **Description:** Tag annotations applied to the metadata record.

### TenantIdentifier

- **Field API Name:** `TenantIdentifier__c`
- **Data Type:** TEXT
- **Description:** Owning tenant of the metadata record.

### TimestampVersionDateTime

- **Field API Name:** `TimestampVersionDateTime__c`
- **Data Type:** DATETIME
- **Description:** Version timestamp used for change tracking.
