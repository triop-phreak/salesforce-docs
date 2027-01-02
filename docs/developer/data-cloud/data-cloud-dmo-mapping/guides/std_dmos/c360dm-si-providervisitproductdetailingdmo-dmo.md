---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54a93ee0c87a8bed73be2340c3c611af31c7a5f3c28c90bde86151d4700e6e97
title: Provider Visit Product Detailing DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-providervisitproductdetailingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitproductdetailingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e75218d8755ff796e58d4207fdda7abd2f0a06755fa0a190af4e08617a5c9dd5
products:
  - Data 360
---
# Provider Visit Product Detailing DMO

## Object Properties

**Object API Name:** `ssot__ProviderVisitProductDetailing__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProviderVisitId** has a FOREIGNKEY relationship with the [Provider Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitdmo-dmo.md) `Id` field.
- **ProductTherapeuticAreaId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **ProductIndicationId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **BrandId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.


## Fields

- [AdditionalInformationText](#additionalinformationtext)
- [BrandId](#brandid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsGeneratedFromPresentation](#isgeneratedfrompresentation)
- [IsOffLabel](#isofflabel)
- [KQ_BrandId](#kq_brandid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [KQ_ProductIndicationId](#kq_productindicationid)
- [KQ_ProductTherapeuticAreaId](#kq_producttherapeuticareaid)
- [KQ_ProviderVisitId](#kq_providervisitid)
- [NextPrvdVisitProductObjectiveText](#nextprvdvisitproductobjectivetext)
- [ProductHierarchyName](#producthierarchyname)
- [ProductId](#productid)
- [ProductIndicationId](#productindicationid)
- [ProductObject](#productobject)
- [ProductTherapeuticAreaId](#producttherapeuticareaid)
- [ProviderVisitId](#providervisitid)
- [SequenceNumber](#sequencenumber)

### AdditionalInformationText

- **Field API Name:** `ssot__AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** Information captured on signature capture or Provider Visit submission for auditability including Product Name.

### BrandId

- **Field API Name:** `ssot__BrandId__c`
- **Data Type:** TEXT
- **Description:** Brand discussed during the Provider Visit.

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
- **Description:** Required. A unique, system-generated identifier for this ProviderVisitProductDetailing record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsGeneratedFromPresentation

- **Field API Name:** `ssot__IsGeneratedFromPresentation__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record is generated based on an Intelligent Content presentation.

### IsOffLabel

- **Field API Name:** `ssot__IsOffLabel__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the product detailing is off-label.

### KQ_BrandId

- **Field API Name:** `KQ_BrandId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BrandId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ProductIndicationId

- **Field API Name:** `KQ_ProductIndicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductIndicationId

### KQ_ProductTherapeuticAreaId

- **Field API Name:** `KQ_ProductTherapeuticAreaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductTherapeuticAreaId

### KQ_ProviderVisitId

- **Field API Name:** `KQ_ProviderVisitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderVisitId

### NextPrvdVisitProductObjectiveText

- **Field API Name:** `ssot__NextPrvdVisitProductObjectiveText__c`
- **Data Type:** TEXT
- **Description:** Next visit objective for the Provider regarding the detailing product to help the field user better prepare for the upcoming visit.

### ProductHierarchyName

- **Field API Name:** `ssot__ProductHierarchyName__c`
- **Data Type:** TEXT
- **Description:** Generated name of the Brand, Indication and Therapeutic Area combination discussed during the Provider Visit.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The product discussed during the Provider Visit.

### ProductIndicationId

- **Field API Name:** `ssot__ProductIndicationId__c`
- **Data Type:** TEXT
- **Description:** Indication discussed during the Provider Visit.

### ProductObject

- **Field API Name:** `ssot__ProductObject__c`
- **Data Type:** TEXT
- **Description:** The name of the product field record object.

### ProductTherapeuticAreaId

- **Field API Name:** `ssot__ProductTherapeuticAreaId__c`
- **Data Type:** TEXT
- **Description:** Therapeutic area discussed during the Provider Visit.

### ProviderVisitId

- **Field API Name:** `ssot__ProviderVisitId__c`
- **Data Type:** TEXT
- **Description:** The associated Provider Visit record.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Indicates the order in which the product information is delivered to the provider.
