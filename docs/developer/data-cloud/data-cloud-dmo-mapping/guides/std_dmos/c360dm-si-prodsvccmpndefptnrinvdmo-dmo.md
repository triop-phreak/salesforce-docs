---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8f2e94b4272a4f9f6303f5cae30156af245b71130814c2070d4c9cc1cfa49b4
title: Prod Svc Cmpn Def Ptnr Inv DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-prodsvccmpndefptnrinvdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodsvccmpndefptnrinvdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a57f389415723582cf47bd34bbc0b49a6793a593013cb68949425eb8c896de83
products:
  - Data 360
---
# Prod Svc Cmpn Def Ptnr Inv DMO

Represents information about the partner-held inventory of the items that are impacted by a product service campaign. Stores the granular details, such as inventory status and impacted unit count, facilitating simplified tracking and efficient execution of the product service campaign.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProdSvcCmpnDefPtnrInv_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductSvcCampaignDefId** has a FOREIGNKEY relationship with the [Product Svc Campaign Def DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productsvccampaigndefdmo-dmo.md) `Id` field.
- **PartnerAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LocationProductInventoryId** has a FOREIGNKEY relationship with the [Location Product Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationproductinventorydmo-dmo.md) `Id` field.
- **PointOfContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InventoryStatus](#inventorystatus)
- [KQ_Id](#kq_id)
- [KQ_LocationProductInventoryId](#kq_locationproductinventoryid)
- [KQ_PartnerAccountId](#kq_partneraccountid)
- [KQ_PointOfContactId](#kq_pointofcontactid)
- [KQ_ProductSvcCampaignDefId](#kq_productsvccampaigndefid)
- [LocationProductInventoryId](#locationproductinventoryid)
- [PartnerAccountId](#partneraccountid)
- [PartnerType](#partnertype)
- [PointOfContactId](#pointofcontactid)
- [ProdtSvcCmpnPtnrInvName](#prodtsvccmpnptnrinvname)
- [ProductSvcCampaignDefId](#productsvccampaigndefid)
- [UnsoldInventoryQuantity](#unsoldinventoryquantity)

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

### InventoryStatus

- **Field API Name:** `InventoryStatus__c`
- **Data Type:** TEXT
- **Description:** The status of inventory at each partner location.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationProductInventoryId

- **Field API Name:** `KQ_LocationProductInventoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationProductInventoryId

### KQ_PartnerAccountId

- **Field API Name:** `KQ_PartnerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartnerAccountId

### KQ_PointOfContactId

- **Field API Name:** `KQ_PointOfContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PointOfContactId

### KQ_ProductSvcCampaignDefId

- **Field API Name:** `KQ_ProductSvcCampaignDefId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductSvcCampaignDefId

### LocationProductInventoryId

- **Field API Name:** `LocationProductInventoryId__c`
- **Data Type:** TEXT
- **Description:** The unsold inventory of the partner associated with a product service campaign.

### PartnerAccountId

- **Field API Name:** `PartnerAccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the product service campaign definition partner inventory.

### PartnerType

- **Field API Name:** `PartnerType__c`
- **Data Type:** TEXT
- **Description:** The role of the partner associated with a product service campaign, such as a distributor or a dealer.

### PointOfContactId

- **Field API Name:** `PointOfContactId__c`
- **Data Type:** TEXT
- **Description:** The point of contact for the partner associated with a product service campaign.

### ProdtSvcCmpnPtnrInvName

- **Field API Name:** `ProdtSvcCmpnPtnrInvName__c`
- **Data Type:** TEXT
- **Description:** The name of the Product Service Campaign Definition Partner Inventory record.

### ProductSvcCampaignDefId

- **Field API Name:** `ProductSvcCampaignDefId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign definition associated with the product service campaign definition partner inventory.

### UnsoldInventoryQuantity

- **Field API Name:** `UnsoldInventoryQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of unsold and impacted inventory units.
