---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dd58ec6eba051dd1d185b5dae1e94ba35d5768db5b50efbbeb8d1bbd41777fa
title: Provider Visit Product Discussion DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-providervisitproductdiscussiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitproductdiscussiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e36df3c1c856d8c807425e9659ec8bc743cf3462bb8792ed2ff497f9abefeb5
products:
  - Data 360
---
# Provider Visit Product Discussion DMO

## Object Properties

**Object API Name:** `ssot__ProviderVisitProductDiscussion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProviderVisitProductDetailingId** has a FOREIGNKEY relationship with the [Provider Visit Product Detailing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitproductdetailingdmo-dmo.md) `Id` field.


## Fields

- [AdditionalInformationText](#additionalinformationtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProviderVisitProductDetailingId](#kq_providervisitproductdetailingid)
- [NoteText](#notetext)
- [ProviderVisitProductDetailingId](#providervisitproductdetailingid)

### AdditionalInformationText

- **Field API Name:** `ssot__AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** Information captured on signature capture or Provider Visit submission for auditability.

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
- **Description:** Required. A unique, system-generated identifier for this ProviderVisitProductDiscussion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProviderVisitProductDetailingId

- **Field API Name:** `KQ_ProviderVisitProductDetailingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderVisitProductDetailingId

### NoteText

- **Field API Name:** `ssot__NoteText__c`
- **Data Type:** TEXT
- **Description:** Notes associated with the product discussion.

### ProviderVisitProductDetailingId

- **Field API Name:** `ssot__ProviderVisitProductDetailingId__c`
- **Data Type:** TEXT
- **Description:** The parent associated Provider Visit Product Detailing record.
