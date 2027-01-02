---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b839026864b3592c7bb6b000ed5e8f0cbc2c7119c8e381886c185f4f9d177365
title: Asset Location DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetlocationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetlocationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ebe2792ac1d7b4550db0c7b9b6fdad69d92345c90215af301f8d15d86d751c4
products:
  - Data 360
---
# Asset Location DMO

Asset sightings and location tracking for repossession assets, such as license-plate-recognition hits, GPS pings, and field-agent sightings, including geolocation, captured plate, confidence score, and links to the item and a location. Auto-numbered AL-.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AssetLocation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **RepossessionItemId** has a FOREIGNKEY relationship with the [Repossession Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemdmo-dmo.md) `Id` field.
- **AddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AddressId](#addressid)
- [AssetId](#assetid)
- [AssetLocationName](#assetlocationname)
- [CapturedLicensePlateNumber](#capturedlicenseplatenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [ConfidenceScoreNumber](#confidencescorenumber)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GeolocationLatitude](#geolocationlatitude)
- [GeolocationLongitude](#geolocationlongitude)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [LocationCategory](#locationcategory)
- [LocationId](#locationid)
- [LocationStatus](#locationstatus)
- [RepossessionItemId](#repossessionitemid)
- [SightingDateTime](#sightingdatetime)
- [SourceType](#sourcetype)

### AddressId

- **Field API Name:** `AddressId__c`
- **Data Type:** TEXT
- **Description:** The street address where the asset was last seen or detected.

### AssetId

- **Field API Name:** `AssetId__c`
- **Data Type:** TEXT
- **Description:** The asset being tracked for a specific sighting or location update.

### AssetLocationName

- **Field API Name:** `AssetLocationName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated record name for the asset location (autonumber format AL-{000000000}).

### CapturedLicensePlateNumber

- **Field API Name:** `CapturedLicensePlateNumber__c`
- **Data Type:** TEXT
- **Description:** The license plate number captured during the sighting, used to confirm the asset's identity.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `CommentsText__c`
- **Data Type:** TEXT
- **Description:** Additional notes or observations recorded for the sighting, such as the asset's surroundings and condition.

### ConfidenceScoreNumber

- **Field API Name:** `ConfidenceScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** A score from 0 to 100 indicating the system's confidence that the sighted asset matches the target asset.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GeolocationLatitude

- **Field API Name:** `GeolocationLatitude__c`
- **Data Type:** DOUBLE
- **Description:** The latitude coordinate of the location where the asset was sighted.

### GeolocationLongitude

- **Field API Name:** `GeolocationLongitude__c`
- **Data Type:** DOUBLE
- **Description:** The longitude coordinate of the location where the asset was sighted.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified the record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### LocationCategory

- **Field API Name:** `LocationCategory__c`
- **Data Type:** TEXT
- **Description:** The category of the location where the asset is located, such as a storage yard or a dealership.

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** The location of the asset, such as a warehouse.

### LocationStatus

- **Field API Name:** `LocationStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the location associated with the asset.

### RepossessionItemId

- **Field API Name:** `RepossessionItemId__c`
- **Data Type:** TEXT
- **Description:** The repossession item associated with the asset location tracking record.

### SightingDateTime

- **Field API Name:** `SightingDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp at which the sighting was recorded or the asset's location was updated.

### SourceType

- **Field API Name:** `SourceType__c`
- **Data Type:** TEXT
- **Description:** The origin of the location data, such as a license plate reader, a field agent, or a GPS ping.
