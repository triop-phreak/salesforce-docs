---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e143da5dbe70498031e58092a9dd468e4e4f28b26ea03ce0fb1afe773e534525
title: Prodt Svc Cmpn Rel Cse DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-prodtsvccmpnrelcsedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodtsvccmpnrelcsedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ace66e36459fa4570ea2faa6908ba6e89941c4989b7ec6c1b64e8a00ca08d95f
products:
  - Data 360
---
# Prodt Svc Cmpn Rel Cse DMO

Represents the relationship between the definition items and the causal products for the service campaign. Represents which definition items are caused by the malfunctioning items.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProdtSvcCmpnRelCse_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductSvcCampaignDefId** has a FOREIGNKEY relationship with the [Product Svc Campaign Def DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productsvccampaigndefdmo-dmo.md) `Id` field.
- **ProdtSvcCmpnGrpCsePrdtId** has a FOREIGNKEY relationship with the [Prodt Svc Cmpn Cse Prodt DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodtsvccmpncseprodtdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProdtSvcCmpnGrpCsePrdtId](#kq_prodtsvccmpngrpcseprdtid)
- [KQ_ProductSvcCampaignDefId](#kq_productsvccampaigndefid)
- [ProdtSvcCmpnGrpCsePrdtId](#prodtsvccmpngrpcseprdtid)
- [ProdtSvcCmpnRelaCsePrdNm](#prodtsvccmpnrelacseprdnm)
- [ProductSvcCampaignDefId](#productsvccampaigndefid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProdtSvcCmpnGrpCsePrdtId

- **Field API Name:** `KQ_ProdtSvcCmpnGrpCsePrdtId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProdtSvcCmpnGrpCsePrdtId

### KQ_ProductSvcCampaignDefId

- **Field API Name:** `KQ_ProductSvcCampaignDefId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductSvcCampaignDefId

### ProdtSvcCmpnGrpCsePrdtId

- **Field API Name:** `ProdtSvcCmpnGrpCsePrdtId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign group definition cause associated with the product service campaign definition related cause.

### ProdtSvcCmpnRelaCsePrdNm

- **Field API Name:** `ProdtSvcCmpnRelaCsePrdNm__c`
- **Data Type:** TEXT
- **Description:** The name of the Product Service Campaign Definition Related Causal Product record.

### ProductSvcCampaignDefId

- **Field API Name:** `ProductSvcCampaignDefId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign definition associated with the product service campaign definition related cause.
