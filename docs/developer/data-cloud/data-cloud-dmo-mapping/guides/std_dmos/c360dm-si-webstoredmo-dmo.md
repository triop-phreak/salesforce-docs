---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81c967421f7686cb0a5f6a670fff1d769e13f550bfef7f9305755575c90e7b52
title: Web Store DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-webstoredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-webstoredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 064a29a39d0aa906af57159a392b8b7772b713f737886560187f81ccbb0feff0
products:
  - Data 360
---
# Web Store DMO

## Object Properties

**Object API Name:** `ssot__WebStore__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ShipFromAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CheckoutTimeToLiveMinutesQuantity](#checkouttimetoliveminutesquantity)
- [CheckoutValidAfterDate](#checkoutvalidafterdate)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultLanguage](#defaultlanguage)
- [Description](#description)
- [GuestCartTimeToLiveMinutesQuantity](#guestcarttimetoliveminutesquantity)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsGuestBrowsingEnabled](#isguestbrowsingenabled)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_ShipFromAddressId](#kq_shipfromaddressid)
- [LocationId](#locationid)
- [Name](#name)
- [PricingStrategy](#pricingstrategy)
- [SalesStoreType](#salesstoretype)
- [ShipFromAddressId](#shipfromaddressid)
- [SupportedCurrenciesText](#supportedcurrenciestext)
- [SupportedLanguagesText](#supportedlanguagestext)
- [WebStoreType](#webstoretype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CheckoutTimeToLiveMinutesQuantity

- **Field API Name:** `ssot__CheckoutTimeToLiveMinutesQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of minutes remaining for the registered user to complete checkout before it expires.

### CheckoutValidAfterDate

- **Field API Name:** `ssot__CheckoutValidAfterDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the checkout valid after date.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DefaultLanguage

- **Field API Name:** `ssot__DefaultLanguage__c`
- **Data Type:** TEXT
- **Description:** The primary supported language for your store.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the store.

### GuestCartTimeToLiveMinutesQuantity

- **Field API Name:** `ssot__GuestCartTimeToLiveMinutesQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of minutes remaining for the guest to complete checkout before it expires.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WebStore record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsGuestBrowsingEnabled

- **Field API Name:** `ssot__IsGuestBrowsingEnabled__c`
- **Data Type:** TEXT
- **Description:** Indicates whether guest browsing is enabled for this store (true) or not (false). Set the option to true to allow guest buyers access to products in the store.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ShipFromAddressId

- **Field API Name:** `KQ_ShipFromAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShipFromAddressId

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The location associated with the address.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the catalog.

### PricingStrategy

- **Field API Name:** `ssot__PricingStrategy__c`
- **Data Type:** TEXT
- **Description:** Possible values are: - LowestPrice— Best Price - Priority— Priority Price The default value is LowestPrice.

### SalesStoreType

- **Field API Name:** `ssot__SalesStoreType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sales store type.

### ShipFromAddressId

- **Field API Name:** `ssot__ShipFromAddressId__c`
- **Data Type:** TEXT
- **Description:** What address is used to describe the ship-from location on shipments from this Sales Store.

### SupportedCurrenciesText

- **Field API Name:** `ssot__SupportedCurrenciesText__c`
- **Data Type:** TEXT
- **Description:** The text content for the supported currencies of the web store. Maximum size is 255 characters.

### SupportedLanguagesText

- **Field API Name:** `ssot__SupportedLanguagesText__c`
- **Data Type:** TEXT
- **Description:** Languages supported in the store. Maximum size is 255 characters.

### WebStoreType

- **Field API Name:** `ssot__WebStoreType__c`
- **Data Type:** TEXT
- **Description:** Required. Type of store that can be created. Possible values are: - B2B - B2C - B2CE - OMS The default value is B2B. Maximum size is 15 characters.
