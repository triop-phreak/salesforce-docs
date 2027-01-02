---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4354f9a9c2356beb9bfc9df26591b2a0cc97542a6d5a2093dfd8dfd17726052
title: Prodt Svc Cmpn Prodt Btch DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-prodtsvccmpnprodtbtchdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodtsvccmpnprodtbtchdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3981c2b1836cec99f668214abfc3aca1470d810a7a42add3382cde18562c979b
products:
  - Data 360
---
# Prodt Svc Cmpn Prodt Btch DMO

Represents the production batch details for a product campaign definition item.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProdtSvcCmpnProdtBtch_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductSvcCampaignDefId** has a FOREIGNKEY relationship with the [Product Svc Campaign Def DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productsvccampaigndefdmo-dmo.md) `Id` field.
- **ProductionBatchId** has a FOREIGNKEY relationship with the [Production Batch DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productionbatchdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductionBatchId](#kq_productionbatchid)
- [KQ_ProductSvcCampaignDefId](#kq_productsvccampaigndefid)
- [ProductionBatchId](#productionbatchid)
- [ProductSvcCampaignDefId](#productsvccampaigndefid)
- [ProductSvcCmpnProdtBtchNm](#productsvccmpnprodtbtchnm)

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

### KQ_ProductionBatchId

- **Field API Name:** `KQ_ProductionBatchId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductionBatchId

### KQ_ProductSvcCampaignDefId

- **Field API Name:** `KQ_ProductSvcCampaignDefId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductSvcCampaignDefId

### ProductionBatchId

- **Field API Name:** `ProductionBatchId__c`
- **Data Type:** TEXT
- **Description:** The production batch associated with the product service campaign definition production batch.

### ProductSvcCampaignDefId

- **Field API Name:** `ProductSvcCampaignDefId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign definition associated with the product service campaign definition production batch.

### ProductSvcCmpnProdtBtchNm

- **Field API Name:** `ProductSvcCmpnProdtBtchNm__c`
- **Data Type:** TEXT
- **Description:** The name of the Product Service Campaign Definition Production Batch record.
