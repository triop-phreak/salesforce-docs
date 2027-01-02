---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 328ca25971edbd0ad7fbb602fe085da72ea08e4838aa2aac70e4868608a54010
title: Provider Visit Detailing Product Message DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-providervisitdtlproductmessagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitdtlproductmessagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8601f187b37c83e8f2a3a52e84e39de00c4b46dea41cea629318c3ff225066df
products:
  - Data 360
---
# Provider Visit Detailing Product Message DMO

## Object Properties

**Object API Name:** `ssot__ProviderVisitDtlProductMessage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProviderVisitProductDetailingId** has a FOREIGNKEY relationship with the [Provider Visit Product Detailing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitproductdetailingdmo-dmo.md) `Id` field.
- **ProductGuidanceId** has a FOREIGNKEY relationship with the [Product Guidance DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productguidancedmo-dmo.md) `Id` field.


## Fields

- [AdditionalInformationText](#additionalinformationtext)
- [CapturedReactionText](#capturedreactiontext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsGeneratedFromPresentation](#isgeneratedfrompresentation)
- [KQ_Id](#kq_id)
- [KQ_ProductGuidanceId](#kq_productguidanceid)
- [KQ_ProviderVisitProductDetailingId](#kq_providervisitproductdetailingid)
- [ProductGuidanceId](#productguidanceid)
- [ProviderVisitProductDetailingId](#providervisitproductdetailingid)
- [ReactionType](#reactiontype)

### AdditionalInformationText

- **Field API Name:** `ssot__AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** Information captured on signature capture or Provider Visit submission for auditability.

### CapturedReactionText

- **Field API Name:** `ssot__CapturedReactionText__c`
- **Data Type:** TEXT
- **Description:** Provider's reaction to detailing product message (custom).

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProviderVisitDtlProductMessage record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsGeneratedFromPresentation

- **Field API Name:** `ssot__IsGeneratedFromPresentation__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record is generated based on an Intelligent Content presentation.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductGuidanceId

- **Field API Name:** `KQ_ProductGuidanceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductGuidanceId

### KQ_ProviderVisitProductDetailingId

- **Field API Name:** `KQ_ProviderVisitProductDetailingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderVisitProductDetailingId

### ProductGuidanceId

- **Field API Name:** `ssot__ProductGuidanceId__c`
- **Data Type:** TEXT
- **Description:** Reference to Detailing Product Message record.

### ProviderVisitProductDetailingId

- **Field API Name:** `ssot__ProviderVisitProductDetailingId__c`
- **Data Type:** TEXT
- **Description:** The parent associated Provider Visit Product Detailing record.

### ReactionType

- **Field API Name:** `ssot__ReactionType__c`
- **Data Type:** TEXT
- **Description:** Provider's reaction to detailing product message (standard).
