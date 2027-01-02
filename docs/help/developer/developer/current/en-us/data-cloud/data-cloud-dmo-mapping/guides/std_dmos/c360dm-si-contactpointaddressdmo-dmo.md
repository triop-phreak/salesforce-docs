---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9632341cc4d15c9fce7658ae6bcdd93cdfe87ef15c766cae4ed08bd5e576f989
title: Contact Point Address DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactpointaddressdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6072e12e6d4392a8f4ccdca8f38f34afa16c3940ae6380e1892a27297cc0925
products:
  - Data 360
---
# Contact Point Address DMO

Mailing address for a party e.g. 123 Main St, Big City, CA12345, USA

## Object Properties

**Object API Name:** `ssot__ContactPointAddress__dlm`  
**Category:** Related  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **StateProvinceId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **ContactPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **PhysicalLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **AddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **CreationEventId** has a FOREIGNKEY relationship with the [Shopping Cart Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingcartengagementdmo-dmo.md) `Id` field.
- **CreationEventId** has a FOREIGNKEY relationship with the [Shopping Cart DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingcartdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [AddressId](#addressid)
- [AddressLine1](#addressline1)
- [AddressLine2](#addressline2)
- [AddressLine3](#addressline3)
- [AddressLine4](#addressline4)
- [BestTimeToContactEndTime](#besttimetocontactendtime)
- [BestTimeToContactStartTime](#besttimetocontactstarttime)
- [BestTimeToContactTimezoneId](#besttimetocontacttimezoneid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CityId](#cityid)
- [CityName](#cityname)
- [ContactPhoneId](#contactphoneid)
- [ContactPointAddressName](#contactpointaddressname)
- [ContactPointTypeId](#contactpointtypeid)
- [CountryId](#countryid)
- [CountryName](#countryname)
- [CountryRegionId](#countryregionid)
- [CreatedDate](#createddate)
- [CreationEventId](#creationeventid)
- [CreationEventObject](#creationeventobject)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [ForBusinessUse](#forbusinessuse)
- [ForPersonalUse](#forpersonaluse)
- [GeoAccuracy](#geoaccuracy)
- [GeocodeAccuracyType](#geocodeaccuracytype)
- [GeoLatitude](#geolatitude)
- [GeoLongitude](#geolongitude)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsUndeliverable](#isundeliverable)
- [IsUsedForBilling](#isusedforbilling)
- [IsUsedforMailing](#isusedformailing)
- [IsUsedForShipping](#isusedforshipping)
- [KQ_AddressId](#kq_addressid)
- [KQ_ContactPhoneId](#kq_contactphoneid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [KQ_PhysicalLocationId](#kq_physicallocationid)
- [KQ_StateProvinceId](#kq_stateprovinceid)
- [LastModifiedDate](#lastmodifieddate)
- [PartyId](#partyid)
- [PartyRoleId](#partyroleid)
- [PhysicalLocationId](#physicallocationid)
- [PostalCodeId](#postalcodeid)
- [PostalCodeText](#postalcodetext)
- [PreferenceRankNumber](#preferenceranknumber)
- [PrimaryFlag](#primaryflag)
- [ProfileFirstCreatedDate](#profilefirstcreateddate)
- [ProfileLastUpdatedDate](#profilelastupdateddate)
- [ProfileOccurrenceCount](#profileoccurrencecount)
- [StateProvinceId](#stateprovinceid)
- [StateProvinceName](#stateprovincename)
- [TimezoneCode](#timezonecode)
- [UsageType](#usagetype)

### ActiveFromDate

- **Field API Name:** `ssot__ActiveFromDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active from date.

### ActiveToDate

- **Field API Name:** `ssot__ActiveToDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active to date.

### AddressId

- **Field API Name:** `ssot__AddressId__c`
- **Data Type:** TEXT
- **Description:** Required. The unique identifier of the related Address record. Maximum size is 36 characters.

### AddressLine1

- **Field API Name:** `ssot__AddressLine1__c`
- **Data Type:** TEXT
- **Description:** First line of an address. For example, the street number and street name. Maximum size is 20 characters.

### AddressLine2

- **Field API Name:** `ssot__AddressLine2__c`
- **Data Type:** TEXT
- **Description:** Second line of an address. For example, building or suite number.

### AddressLine3

- **Field API Name:** `ssot__AddressLine3__c`
- **Data Type:** TEXT
- **Description:** Third line of an address.

### AddressLine4

- **Field API Name:** `ssot__AddressLine4__c`
- **Data Type:** TEXT
- **Description:** Forth line of an address.

### BestTimeToContactEndTime

- **Field API Name:** `ssot__BestTimeToContactEndTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the best time to contact end time.

### BestTimeToContactStartTime

- **Field API Name:** `ssot__BestTimeToContactStartTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the best time to contact start time.

### BestTimeToContactTimezoneId

- **Field API Name:** `ssot__BestTimeToContactTimezoneId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CityId

- **Field API Name:** `ssot__CityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CityName

- **Field API Name:** `ssot__CityName__c`
- **Data Type:** TEXT
- **Description:** The city where this entity is located. Maximum size is 255 characters.

### ContactPhoneId

- **Field API Name:** `ssot__ContactPhoneId__c`
- **Data Type:** TEXT
- **Description:** Phone number associated with the address. The field is available only if the B2B Commerce license is enabled. This is a One to One (1:1) relationship field. ContactPointAddresses is the relationship name and Contact Point Phone is the referenced object. Maximum size is 36 characters.

### ContactPointAddressName

- **Field API Name:** `ssot__ContactPointAddressName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the contact point address name.

### ContactPointTypeId

- **Field API Name:** `ssot__ContactPointTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CountryId

- **Field API Name:** `ssot__CountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CountryName

- **Field API Name:** `ssot__CountryName__c`
- **Data Type:** TEXT
- **Description:** The name of the country where this entity is located. Maximum size is 255 characters.

### CountryRegionId

- **Field API Name:** `ssot__CountryRegionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CreationEventId

- **Field API Name:** `ssot__CreationEventId__c`
- **Data Type:** TEXT
- **Description:** An engagement or other event where a user chose to add a new address to their profile.

### CreationEventObject

- **Field API Name:** `ssot__CreationEventObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object for which the CreationEventObjectId identifies one instance.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ForBusinessUse

- **Field API Name:** `ssot__ForBusinessUse__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the for business use.

### ForPersonalUse

- **Field API Name:** `ssot__ForPersonalUse__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the for personal use.

### GeoAccuracy

- **Field API Name:** `ssot__GeoAccuracy__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the geo accuracy. Do not include currency symbols or commas.

### GeocodeAccuracyType

- **Field API Name:** `ssot__GeocodeAccuracyType__c`
- **Data Type:** TEXT
- **Description:** Accuracy Type provides more information about a Place's Latitude & Longitude attributes.  For example, Zip/Postal Code means that the latitude and longitude indicate the point at the center of the ZIP or postal code area for an address.

### GeoLatitude

- **Field API Name:** `ssot__GeoLatitude__c`
- **Data Type:** DOUBLE
- **Description:** Used with Longitude to specify the precise geolocation of an address. Acceptable values are numbers between –90 and 90 up to 15 decimal places.

### GeoLongitude

- **Field API Name:** `ssot__GeoLongitude__c`
- **Data Type:** DOUBLE
- **Description:** Used with Latitude to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 up to 15 decimal places.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContactPointAddress record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the contact point address is active (true) or not (false). For example, the status picklist might contain Draft, Ready for Review, and Ready for Activation values with a Status Code of Draft.

### IsUndeliverable

- **Field API Name:** `ssot__IsUndeliverable__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is undeliverable.

### IsUsedForBilling

- **Field API Name:** `ssot__IsUsedForBilling__c`
- **Data Type:** TEXT
- **Description:** True if the address is used for billing purposes.

### IsUsedforMailing

- **Field API Name:** `ssot__IsUsedforMailing__c`
- **Data Type:** TEXT
- **Description:** True if the address is used for mailing purposes.

### IsUsedForShipping

- **Field API Name:** `ssot__IsUsedForShipping__c`
- **Data Type:** TEXT
- **Description:** True if the address is used for shipping purposes.

### KQ_AddressId

- **Field API Name:** `KQ_AddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AddressId

### KQ_ContactPhoneId

- **Field API Name:** `KQ_ContactPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPhoneId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_PhysicalLocationId

- **Field API Name:** `KQ_PhysicalLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PhysicalLocationId

### KQ_StateProvinceId

- **Field API Name:** `KQ_StateProvinceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StateProvinceId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContactPointAddress record. Maximum size is 36 characters.

### PartyRoleId

- **Field API Name:** `ssot__PartyRoleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PhysicalLocationId

- **Field API Name:** `ssot__PhysicalLocationId__c`
- **Data Type:** TEXT
- **Description:** Where is this address physically located.

### PostalCodeId

- **Field API Name:** `ssot__PostalCodeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PostalCodeText

- **Field API Name:** `ssot__PostalCodeText__c`
- **Data Type:** TEXT
- **Description:** The postal code of the contact point address. Maximum size is 255 characters.

### PreferenceRankNumber

- **Field API Name:** `ssot__PreferenceRankNumber__c`
- **Data Type:** DOUBLE
- **Description:** Preference rank when there are multiple contact point addresses.

### PrimaryFlag

- **Field API Name:** `ssot__PrimaryFlag__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the primary flag.

### ProfileFirstCreatedDate

- **Field API Name:** `ssot__ProfileFirstCreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### ProfileLastUpdatedDate

- **Field API Name:** `ssot__ProfileLastUpdatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the profile last updated date.

### ProfileOccurrenceCount

- **Field API Name:** `ssot__ProfileOccurrenceCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of profile occurrences for this record.

### StateProvinceId

- **Field API Name:** `ssot__StateProvinceId__c`
- **Data Type:** TEXT
- **Description:** State for the address of the lead. This is a One to One (1:1) relationship field. ContactPointAddresses is the relationship name and State Province is the referenced object. Maximum size is 36 characters.

### StateProvinceName

- **Field API Name:** `ssot__StateProvinceName__c`
- **Data Type:** TEXT
- **Description:** State for the billing address for this order. Maximum size is 255 characters.

### TimezoneCode

- **Field API Name:** `ssot__TimezoneCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the timezone code.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The usage type of this address. For instance, whether it’s a work address or a home address.
