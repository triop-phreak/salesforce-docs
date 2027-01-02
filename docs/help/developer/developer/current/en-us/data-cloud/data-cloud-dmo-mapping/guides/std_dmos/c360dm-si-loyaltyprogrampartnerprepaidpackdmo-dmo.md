---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d399728145f59faa81ce70eadfbac1296a173605d8f7f8e850fdde0c3605b23b
title: Loyalty Program Partner Prepaid Pack DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrampartnerprepaidpackdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerprepaidpackdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c568f1d5792818c13111a22074a23df24bffe75d3e41b9bba40368f43e0bd653
products:
  - Data 360
---
# Loyalty Program Partner Prepaid Pack DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramPartnerPrepaidPack__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramPartnerId** has a FOREIGNKEY relationship with the [Loyalty Program Partner DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramPartnerId](#kq_loyaltyprogrampartnerid)
- [LoyaltyProgramPartnerId](#loyaltyprogrampartnerid)
- [Name](#name)
- [OrderId](#orderid)
- [PurchaseDate](#purchasedate)
- [PurchasedPointsNumber](#purchasedpointsnumber)
- [RemainingPointsNumber](#remainingpointsnumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity ended.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramPartnerPrepaidPack record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramPartnerId

- **Field API Name:** `KQ_LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramPartnerId

### LoyaltyProgramPartnerId

- **Field API Name:** `ssot__LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program partner associated with the loyalty program partner prepaid pack.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Partner Prepaid Pack.

### OrderId

- **Field API Name:** `OrderId__c`
- **Data Type:** TEXT
- **Description:** The order associated with the loyalty program partner prepaid pack.

### PurchaseDate

- **Field API Name:** `ssot__PurchaseDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the purchase date.

### PurchasedPointsNumber

- **Field API Name:** `ssot__PurchasedPointsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of points credited to the associated loyalty program partner when a prepaid pack of points is purchased.

### RemainingPointsNumber

- **Field API Name:** `ssot__RemainingPointsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of points remaining in the loyalty program partner's prepaid pack.
