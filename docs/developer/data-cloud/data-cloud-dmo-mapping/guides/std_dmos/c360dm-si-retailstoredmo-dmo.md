---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56443af987de2365927a8454765edb56f5d412e1f91138160dd58e722a5887cd
title: Retail Store DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-retailstoredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-retailstoredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95fc682d720a6b0b58515d5774fbd87d8543c14d65c6cd7178ea3db187bfca3e
products:
  - Data 360
---
# Retail Store DMO

## Object Properties

**Object API Name:** `ssot__RetailStore__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClosingTime](#closingtime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultPricebookId](#defaultpricebookid)
- [DeliveryFrequencyNumber](#deliveryfrequencynumber)
- [DeliveryFrequencyType](#deliveryfrequencytype)
- [DeliveryMethod](#deliverymethod)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LocationId](#locationid)
- [LogoImageURL](#logoimageurl)
- [Name](#name)
- [OpeningTime](#openingtime)
- [PaymentMethodId](#paymentmethodid)
- [PlaceRecordId](#placerecordid)
- [PlaceRecordObject](#placerecordobject)
- [PreferredVisitDaysText](#preferredvisitdaystext)
- [PreferredVisitHoursText](#preferredvisithourstext)
- [PricingStrategy](#pricingstrategy)
- [PrimaryContactId](#primarycontactid)
- [PriorityNumber](#prioritynumber)
- [RecommendedVisitFrequencyNumber](#recommendedvisitfrequencynumber)
- [RecommendedVisitFrequencyType](#recommendedvisitfrequencytype)
- [RetailLocationGroupId](#retaillocationgroupid)
- [RetailStoreType](#retailstoretype)
- [SalesStoreType](#salesstoretype)
- [ShipFromAddressId](#shipfromaddressid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account to which this store belongs to/associated with.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClosingTime

- **Field API Name:** `ssot__ClosingTime__c`
- **Data Type:** DATETIME
- **Description:** The time when the store closes for business.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DefaultPricebookId

- **Field API Name:** `ssot__DefaultPricebookId__c`
- **Data Type:** TEXT
- **Description:** The default list of products and their associated prices. A Sales Store can be related to multiple Pricebooks via the Sales Store Pricebook relationship entity.

### DeliveryFrequencyNumber

- **Field API Name:** `ssot__DeliveryFrequencyNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of times orders are delivered to the store with the specified frequency type.

### DeliveryFrequencyType

- **Field API Name:** `ssot__DeliveryFrequencyType__c`
- **Data Type:** TEXT
- **Description:** The frequency at which orders are delivered to the store.

### DeliveryMethod

- **Field API Name:** `ssot__DeliveryMethod__c`
- **Data Type:** TEXT
- **Description:** The method used for delivering orders to the store.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The detailed description for the store.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RetailStore record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The associated location this sales store located in.

### LogoImageURL

- **Field API Name:** `ssot__LogoImageURL__c`
- **Data Type:** TEXT
- **Description:** The logo of the retail store.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Sales Store.

### OpeningTime

- **Field API Name:** `ssot__OpeningTime__c`
- **Data Type:** DATETIME
- **Description:** The time when the store opens for business.

### PaymentMethodId

- **Field API Name:** `ssot__PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** The method of payment used for transactions of orders for this store.

### PlaceRecordId

- **Field API Name:** `ssot__PlaceRecordId__c`
- **Data Type:** TEXT
- **Description:** The record of place i.e. address/location of the store.

### PlaceRecordObject

- **Field API Name:** `ssot__PlaceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the record i.e. address/location of the store.

### PreferredVisitDaysText

- **Field API Name:** `ssot__PreferredVisitDaysText__c`
- **Data Type:** TEXT
- **Description:** The preferred day to visit the store.

### PreferredVisitHoursText

- **Field API Name:** `ssot__PreferredVisitHoursText__c`
- **Data Type:** TEXT
- **Description:** The preferred time to visit the store.

### PricingStrategy

- **Field API Name:** `ssot__PricingStrategy__c`
- **Data Type:** TEXT
- **Description:** Pricing strategy determines which price to show buyers. Lowest Price means the lowest price available in all pricebooks. Priority price means to order the price by Pricebook order.

### PrimaryContactId

- **Field API Name:** `ssot__PrimaryContactId__c`
- **Data Type:** TEXT
- **Description:** The primary contact for the store.

### PriorityNumber

- **Field API Name:** `ssot__PriorityNumber__c`
- **Data Type:** TEXT
- **Description:** A numeric value describing the relative priority of the store, with 1 the lowest.

### RecommendedVisitFrequencyNumber

- **Field API Name:** `ssot__RecommendedVisitFrequencyNumber__c`
- **Data Type:** TEXT
- **Description:** The frequency of visits to the store.

### RecommendedVisitFrequencyType

- **Field API Name:** `ssot__RecommendedVisitFrequencyType__c`
- **Data Type:** TEXT
- **Description:** The frequency at which retail store visits happen. Values include: Day, Week, Month.

### RetailLocationGroupId

- **Field API Name:** `ssot__RetailLocationGroupId__c`
- **Data Type:** TEXT
- **Description:** The ID of the store group with which the store is associated.

### RetailStoreType

- **Field API Name:** `ssot__RetailStoreType__c`
- **Data Type:** TEXT
- **Description:** Types of retail stores include: RegularStore, FlagshipStore, VirtualStore, VanStore.

### SalesStoreType

- **Field API Name:** `ssot__SalesStoreType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sales store type.

### ShipFromAddressId

- **Field API Name:** `ssot__ShipFromAddressId__c`
- **Data Type:** TEXT
- **Description:** What address is used to describe the ship-from location on shipments from this Sales Store.
