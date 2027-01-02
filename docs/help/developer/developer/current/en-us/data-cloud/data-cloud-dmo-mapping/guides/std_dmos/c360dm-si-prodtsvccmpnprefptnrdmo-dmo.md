---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f60f883fb4049d13ed3379da9c0ab0ef027f729e15fd3efd4d6745038aeb646f
title: Prodt Svc Cmpn Pref Ptnr DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-prodtsvccmpnprefptnrdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodtsvccmpnprefptnrdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd89c53b6cee3105ade3ec2a80fae5df50cdd812b88981979f5fc45c44c3d479
products:
  - Data 360
---
# Prodt Svc Cmpn Pref Ptnr DMO

Represents the preferred dealer or service provider designated to execute the service campaign within a specific geographic area.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProdtSvcCmpnPrefPtnr_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductServiceCampaignId** has a FOREIGNKEY relationship with the [Product Service Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productservicecampaigndmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_ProductServiceCampaignId](#kq_productservicecampaignid)
- [LocationId](#locationid)
- [PartnerPrefRank](#partnerprefrank)
- [ProdtSvcCmpnPrefPtnrName](#prodtsvccmpnprefptnrname)
- [ProductServiceCampaignId](#productservicecampaignid)
- [Role](#role)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the product service campaign preferred partner.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The point of contact for the product service campaign preferred partner.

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

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ProductServiceCampaignId

- **Field API Name:** `KQ_ProductServiceCampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductServiceCampaignId

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** The location of the product service campaign preferred partner.

### PartnerPrefRank

- **Field API Name:** `PartnerPrefRank__c`
- **Data Type:** TEXT
- **Description:** The rank of preference for the product service campaign preferred partner.

### ProdtSvcCmpnPrefPtnrName

- **Field API Name:** `ProdtSvcCmpnPrefPtnrName__c`
- **Data Type:** TEXT
- **Description:** The name of the Product Service Campaign Preferred Partner record.

### ProductServiceCampaignId

- **Field API Name:** `ProductServiceCampaignId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign associated with the product service campaign preferred partner.

### Role

- **Field API Name:** `Role__c`
- **Data Type:** TEXT
- **Description:** The role of the product service campaign preferred partner, such as a supplier.
