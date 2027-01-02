---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da06670afd9e96f8f1719a27d5a24fba2f6833044277c119df80ce865ad6377e
title: Product Svc Campaign Def DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productsvccampaigndefdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productsvccampaigndefdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4bdc1c11087e369468c365ef860f8164f3fe3a4f9bc6f03cb0786b9b3da19a8
products:
  - Data 360
---
# Product Svc Campaign Def DMO

Represents the item for which service process campaign has been initiated. It holds information about the products for which service campagin has to be executed upon.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProductSvcCampaignDef_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductSvcCmpnGrpDefId** has a FOREIGNKEY relationship with the [Prodt Svc Campaign Grp Def DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodtsvccampaigngrpdefdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **BusinessBrandId** has a FOREIGNKEY relationship with the [Brand DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-branddmo-dmo.md) `Id` field.
- **ManufacturerLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [BusinessBrandId](#businessbrandid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndingSerialNumber](#endingserialnumber)
- [Id](#id)
- [ImpactedUnitCount](#impactedunitcount)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BusinessBrandId](#kq_businessbrandid)
- [KQ_Id](#kq_id)
- [KQ_ManufacturerLocationId](#kq_manufacturerlocationid)
- [KQ_ProductId](#kq_productid)
- [KQ_ProductSvcCmpnGrpDefId](#kq_productsvccmpngrpdefid)
- [MakeName](#makename)
- [ManufacturerLocationId](#manufacturerlocationid)
- [ModelName](#modelname)
- [ModelYear](#modelyear)
- [ProductId](#productid)
- [ProductionEndDate](#productionenddate)
- [ProductionStartDate](#productionstartdate)
- [ProductSvcCampaignDefName](#productsvccampaigndefname)
- [ProductSvcCmpnGrpDefId](#productsvccmpngrpdefid)
- [StartingSerialNumber](#startingserialnumber)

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
- **Description:** The description of the product service campaign definition.

### EndingSerialNumber

- **Field API Name:** `EndingSerialNumber__c`
- **Data Type:** TEXT
- **Description:** The serial number of the last impacted item in a serialized batch of items associated with a product service campaign.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### ImpactedUnitCount

- **Field API Name:** `ImpactedUnitCount__c`
- **Data Type:** DOUBLE
- **Description:** The actual number of units impacted of the product service campaign definition.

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

### KQ_ManufacturerLocationId

- **Field API Name:** `KQ_ManufacturerLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManufacturerLocationId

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

### ManufacturerLocationId

- **Field API Name:** `ManufacturerLocationId__c`
- **Data Type:** TEXT
- **Description:** The location of the manufacturer associated with the product service campaign definition.

### ModelName

- **Field API Name:** `ModelName__c`
- **Data Type:** TEXT
- **Description:** The model name on the product record related to the product service campaign definition.

### ModelYear

- **Field API Name:** `ModelYear__c`
- **Data Type:** DOUBLE
- **Description:** The model year on the product record related to the product service campaign definition.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The impacted product of a product service campaign.

### ProductionEndDate

- **Field API Name:** `ProductionEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when a manufacturer ended production for a faulty product associated with a product service campaign.

### ProductionStartDate

- **Field API Name:** `ProductionStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when a manufacturer began production for a faulty product associated with a product service campaign.

### ProductSvcCampaignDefName

- **Field API Name:** `ProductSvcCampaignDefName__c`
- **Data Type:** TEXT
- **Description:** The name of the Product Service Campaign Definition.

### ProductSvcCmpnGrpDefId

- **Field API Name:** `ProductSvcCmpnGrpDefId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign group definition associated with the product service campaign definition.

### StartingSerialNumber

- **Field API Name:** `StartingSerialNumber__c`
- **Data Type:** TEXT
- **Description:** The serial number of the first impacted item in a serialized batch of items associated with a product service campaign.
