---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 692c587b7832a1a670f03d42e7bba408535f7d1feec9a26c4739a4ce6e7dcc4a
title: Prod Svc Cmpn Grp Def Ptnr DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-prodsvccmpngrpdefptnrdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodsvccmpngrpdefptnrdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28dc6ff1adbf97effbe3c5872a7098e0cd69c574ef4915c3189d8489b942d626
products:
  - Data 360
---
# Prod Svc Cmpn Grp Def Ptnr DMO

Represents the partners or stakeholders involved with the items in a service campaign for communication.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProdSvcCmpnGrpDefPtnr_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductSvcCampaignGrpId** has a FOREIGNKEY relationship with the [Prodt Svc Campaign Grp Def DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodtsvccampaigngrpdefdmo-dmo.md) `Id` field.
- **ProductSvcCmpnRelRecordId** has a FOREIGNKEY relationship with the [Product Svc Campaign Def DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productsvccampaigndefdmo-dmo.md) `Id` field.
- **ProdtSvcCmpnGrpCseRelId** has a FOREIGNKEY relationship with the [Prodt Svc Cmpn Cse Prodt DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodtsvccmpncseprodtdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **PointOfContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_EngagementChannelTypeId](#kq_engagementchanneltypeid)
- [KQ_Id](#kq_id)
- [KQ_PointOfContactId](#kq_pointofcontactid)
- [KQ_ProdtSvcCmpnGrpCseRelId](#kq_prodtsvccmpngrpcserelid)
- [KQ_ProductSvcCampaignGrpId](#kq_productsvccampaigngrpid)
- [KQ_ProductSvcCmpnRelRecordId](#kq_productsvccmpnrelrecordid)
- [PointOfContactId](#pointofcontactid)
- [ProdtSvcCmpnGrpCseRelId](#prodtsvccmpngrpcserelid)
- [ProdtSvcCmpnGrpPtnrName](#prodtsvccmpngrpptnrname)
- [ProductSvcCampaignGrpId](#productsvccampaigngrpid)
- [ProductSvcCmpnRelRecordId](#productsvccmpnrelrecordid)
- [Type](#type)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The associated account of the partner.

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

### EngagementChannelTypeId

- **Field API Name:** `EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** The channel of communication with the partner.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_EngagementChannelTypeId

- **Field API Name:** `KQ_EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PointOfContactId

- **Field API Name:** `KQ_PointOfContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PointOfContactId

### KQ_ProdtSvcCmpnGrpCseRelId

- **Field API Name:** `KQ_ProdtSvcCmpnGrpCseRelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProdtSvcCmpnGrpCseRelId

### KQ_ProductSvcCampaignGrpId

- **Field API Name:** `KQ_ProductSvcCampaignGrpId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductSvcCampaignGrpId

### KQ_ProductSvcCmpnRelRecordId

- **Field API Name:** `KQ_ProductSvcCmpnRelRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductSvcCmpnRelRecordId

### PointOfContactId

- **Field API Name:** `PointOfContactId__c`
- **Data Type:** TEXT
- **Description:** The point of contact for the partner.

### ProdtSvcCmpnGrpCseRelId

- **Field API Name:** `ProdtSvcCmpnGrpCseRelId__c`
- **Data Type:** TEXT
- **Description:** The associated product service campaign group definition causal item record.

### ProdtSvcCmpnGrpPtnrName

- **Field API Name:** `ProdtSvcCmpnGrpPtnrName__c`
- **Data Type:** TEXT
- **Description:** The name of the Product Service Campaign Group Definition Partner record.

### ProductSvcCampaignGrpId

- **Field API Name:** `ProductSvcCampaignGrpId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign group definition associated with the product service campaign group definition partner.

### ProductSvcCmpnRelRecordId

- **Field API Name:** `ProductSvcCmpnRelRecordId__c`
- **Data Type:** TEXT
- **Description:** The associated product service campaign definition record.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The role of the partner, such as a manufacturer, supplier, or dealer.
