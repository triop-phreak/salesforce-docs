---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b660311566bdf38ebc8186b0ef0a55c70ce2c6552cb8938624b530968a4cc3b4
title: Prodt Svc Cmpn Cse Prodt DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-prodtsvccmpncseprodtdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodtsvccmpncseprodtdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f1716b10b57e30b4e2c6e9fd7e14ebf2e573c47a06460e6b857ac7467ae9851
products:
  - Data 360
---
# Prodt Svc Cmpn Cse Prodt DMO

Represents the impacted item which is the cause for service process campaign. Stores information about the causal product which is to be replaced.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProdtSvcCmpnCseProdt_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductSvcCmpnGrpDefId** has a FOREIGNKEY relationship with the [Prodt Svc Campaign Grp Def DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodtsvccampaigngrpdefdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **BusinessBrandId** has a FOREIGNKEY relationship with the [Brand DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-branddmo-dmo.md) `Id` field.


## Fields

- [BusinessBrandId](#businessbrandid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BusinessBrandId](#kq_businessbrandid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [KQ_ProductSvcCmpnGrpDefId](#kq_productsvccmpngrpdefid)
- [MakeName](#makename)
- [ModelName](#modelname)
- [ModelYear](#modelyear)
- [ProdtSvcCmpnCausalPrdtNm](#prodtsvccmpncausalprdtnm)
- [ProductId](#productid)
- [ProductSvcCmpnGrpDefId](#productsvccmpngrpdefid)
- [RemediationType](#remediationtype)
- [ReplacementRqstType](#replacementrqsttype)

### BusinessBrandId

- **Field API Name:** `BusinessBrandId__c`
- **Data Type:** TEXT
- **Description:** The business brand on the product record related to the product service campaign definition.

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The description of the product service campaign group definition cause.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BusinessBrandId

- **Field API Name:** `KQ_BusinessBrandId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessBrandId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ProductSvcCmpnGrpDefId

- **Field API Name:** `KQ_ProductSvcCmpnGrpDefId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductSvcCmpnGrpDefId

### MakeName

- **Field API Name:** `MakeName__c`
- **Data Type:** TEXT
- **Description:** The make name on the product record related to the product service campaign definition.

### ModelName

- **Field API Name:** `ModelName__c`
- **Data Type:** TEXT
- **Description:** The model name on the product record related to the product service campaign definition.

### ModelYear

- **Field API Name:** `ModelYear__c`
- **Data Type:** DOUBLE
- **Description:** The model year on the product record related to the product service campaign definition.

### ProdtSvcCmpnCausalPrdtNm

- **Field API Name:** `ProdtSvcCmpnCausalPrdtNm__c`
- **Data Type:** TEXT
- **Description:** The name of the Product Service Campaign Group Definition Causal Product record.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The faulty product that is the cause of a product service campaign.

### ProductSvcCmpnGrpDefId

- **Field API Name:** `ProductSvcCmpnGrpDefId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign group definition associated with the product service campaign group definition cause.

### RemediationType

- **Field API Name:** `RemediationType__c`
- **Data Type:** TEXT
- **Description:** The remediation plan for a product service campaign, such as replacement or repair.

### ReplacementRqstType

- **Field API Name:** `ReplacementRqstType__c`
- **Data Type:** TEXT
- **Description:** The type of replacement requested for a product service event, such as product return for credit or receiving credit without returning the product.
