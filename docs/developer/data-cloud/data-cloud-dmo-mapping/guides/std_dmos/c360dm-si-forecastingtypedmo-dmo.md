---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40a422800c20b04b8f736aa2492ade347dbcb182897c729b5d6df0596d02e6cf
title: Forecasting Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-forecastingtypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-forecastingtypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 344561d3f397465317aecace4f395bfb023d3c22bede2e03d70987d7a27945dc
products:
  - Data 360
---
# Forecasting Type DMO

## Object Properties

**Object API Name:** `ssot__ForecastingType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [CanDisplayQuotas](#candisplayquotas)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObject](#datasourceobject)
- [DataSourceObjectId](#datasourceobjectid)
- [DeveloperName](#developername)
- [ForecastingGroupId](#forecastinggroupid)
- [ForecastingRoleType](#forecastingroletype)
- [HasAdjustments](#hasadjustments)
- [HasOwnerAdjustments](#hasowneradjustments)
- [HasProductFamily](#hasproductfamily)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsAmount](#isamount)
- [IsCdp](#iscdp)
- [IsDeleted](#isdeleted)
- [IsPlatformType](#isplatformtype)
- [IsQuantity](#isquantity)
- [KQ_Id](#kq_id)
- [Language](#language)
- [LastActivatedDateTime](#lastactivateddatetime)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [MasterLabelText](#masterlabeltext)
- [Name](#name)
- [SystemModstamp](#systemmodstamp)

### CanDisplayQuotas

- **Field API Name:** `ssot__CanDisplayQuotas__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a forecast type can show quota information. The default value isfalse. Available in API version 38.0 and later.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** Required. The user who created the record. Maximum size is 255 characters.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date when the record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObject

- **Field API Name:** `ssot__DataSourceObject__c`
- **Data Type:** TEXT
- **Description:** Data source object of the record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** The name of the forecasting type. TheDeveloperNameis callednamein the Metadata API and Forecasting Type in custom reports.

### ForecastingGroupId

- **Field API Name:** `ssot__ForecastingGroupId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. ForecastingTypes is the relationship name and Forecasting Group is the referenced object. Maximum size is 15 characters.

### ForecastingRoleType

- **Field API Name:** `ssot__ForecastingRoleType__c`
- **Data Type:** TEXT
- **Description:** Required. Indicates whether the role type has a forecasting type, and if so, which forecasting type. Possible values are: - R—User role-based forecasting type - T—Territory1-based forecasting type; not used - Y—Territory2-based forecasting type  Maximum size is 15 characters.

### HasAdjustments

- **Field API Name:** `ssot__HasAdjustments__c`
- **Data Type:** BOOLEAN
- **Description:** Whether forecast managers can adjust forecasts of their immediate subordinates and child territories. The default value isfalse. Available in API version 60.0 and later.

### HasOwnerAdjustments

- **Field API Name:** `ssot__HasOwnerAdjustments__c`
- **Data Type:** BOOLEAN
- **Description:** Whether all forecast users can adjust their own forecasts, including the territory forecasts that they own. The default value isfalse. Available in API version 60.0 and later.

### HasProductFamily

- **Field API Name:** `ssot__HasProductFamily__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a forecasts view includes product families. The default value isfalse. Available in API version 40.0 and later.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the forecasting type is enabled. The default value isfalse.

### IsAmount

- **Field API Name:** `ssot__IsAmount__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the forecasting type is based on the revenue measure. The default value isfalse.

### IsCdp

- **Field API Name:** `ssot__IsCdp__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the forecasting type is cdp (true) or not (false).

### IsDeleted

- **Field API Name:** `ssot__IsDeleted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the forecasting type is deleted (true) or not (false).

### IsPlatformType

- **Field API Name:** `ssot__IsPlatformType__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates a legacy forecast type that wasn’t available before Summer ’21. The default value isfalse. Available in API version 52.0 and later.

### IsQuantity

- **Field API Name:** `ssot__IsQuantity__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the forecasting type is based on the quantity measure. The default value isfalse.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Language

- **Field API Name:** `ssot__Language__c`
- **Data Type:** TEXT
- **Description:** The language of the forecasting type.

### LastActivatedDateTime

- **Field API Name:** `ssot__LastActivatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Read only. The date when a forecast type was activated.

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** ID of the user who last modified the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date when the record was last modified.

### MasterLabelText

- **Field API Name:** `ssot__MasterLabelText__c`
- **Data Type:** TEXT
- **Description:** Required. Controlling label for this forecasting type value. This display value is the internal label that doesn’t get translated. Maximum size is 255 characters.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the forecasting type.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Required. The date and time of the last system modification.
