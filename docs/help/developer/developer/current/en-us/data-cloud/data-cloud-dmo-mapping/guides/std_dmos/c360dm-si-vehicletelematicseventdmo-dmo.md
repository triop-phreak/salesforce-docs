---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04adc1b05334c18b5c9d38e45a99b2c66d18d514890d4622b96518e56361f708
title: Vehicle Telematics Event DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vehicletelematicseventdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicletelematicseventdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bfe633368d5b67bdd10a0cdd244564cc729b4796deafd7bcedc509fc27d53c0
products:
  - Data 360
---
# Vehicle Telematics Event DMO

## Object Properties

**Object API Name:** `ssot__VehicleTelematicsEvent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **VehicleId** has a FOREIGNKEY relationship with the [Vehicle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicledmo-dmo.md) `Id` field.
- **TelematicsProviderId** has a FOREIGNKEY relationship with the [Telematics Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telematicsproviderdmo-dmo.md) `Id` field.
- **SpeedUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AccelerationUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **OdometerReadingUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.


## Fields

- [AccelerationNumber](#accelerationnumber)
- [AccelerationUomId](#accelerationuomid)
- [AssetCategory](#assetcategory)
- [AssetId](#assetid)
- [AssetUniqueIdentifier](#assetuniqueidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CruiseControlStatus](#cruisecontrolstatus)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngineRevolutionsPerMinuteNumber](#enginerevolutionsperminutenumber)
- [EventCategory](#eventcategory)
- [EventSubType](#eventsubtype)
- [EventType](#eventtype)
- [Id](#id)
- [IgnitionStatus](#ignitionstatus)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccelerationUomId](#kq_accelerationuomid)
- [KQ_AssetId](#kq_assetid)
- [KQ_Id](#kq_id)
- [KQ_OdometerReadingUomId](#kq_odometerreadinguomid)
- [KQ_SpeedUomId](#kq_speeduomid)
- [KQ_TelematicsProviderId](#kq_telematicsproviderid)
- [KQ_VehicleId](#kq_vehicleid)
- [Latitude](#latitude)
- [Longitude](#longitude)
- [OdometerReadingNumber](#odometerreadingnumber)
- [OdometerReadingUomId](#odometerreadinguomid)
- [Priority](#priority)
- [SentDateTime](#sentdatetime)
- [SpeedNumber](#speednumber)
- [SpeedUomId](#speeduomid)
- [TelematicsProviderId](#telematicsproviderid)
- [TriggeredDateTime](#triggereddatetime)
- [VehicleId](#vehicleid)

### AccelerationNumber

- **Field API Name:** `ssot__AccelerationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The acceleration of a vehicle when a telematics event is generated.

### AccelerationUomId

- **Field API Name:** `ssot__AccelerationUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for a vehicle's acceleration.

### AssetCategory

- **Field API Name:** `ssot__AssetCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the asset category.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssetUniqueIdentifier

- **Field API Name:** `ssot__AssetUniqueIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the asset unique identifier.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CruiseControlStatus

- **Field API Name:** `ssot__CruiseControlStatus__c`
- **Data Type:** TEXT
- **Description:** The cruise control status of a vehicle when a telematics event is generated.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngineRevolutionsPerMinuteNumber

- **Field API Name:** `ssot__EngineRevolutionsPerMinuteNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of revolutions completed per minute of the vehicle's engine when a telematics event is generated.

### EventCategory

- **Field API Name:** `ssot__EventCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the event category.

### EventSubType

- **Field API Name:** `ssot__EventSubType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the event sub type.

### EventType

- **Field API Name:** `ssot__EventType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the event type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this VehicleTelematicsEvent record. Maximum size is 15 characters.

### IgnitionStatus

- **Field API Name:** `ssot__IgnitionStatus__c`
- **Data Type:** TEXT
- **Description:** The ignition status of a vehicle when a telematics event is generated.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccelerationUomId

- **Field API Name:** `KQ_AccelerationUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccelerationUomId

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OdometerReadingUomId

- **Field API Name:** `KQ_OdometerReadingUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OdometerReadingUomId

### KQ_SpeedUomId

- **Field API Name:** `KQ_SpeedUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SpeedUomId

### KQ_TelematicsProviderId

- **Field API Name:** `KQ_TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TelematicsProviderId

### KQ_VehicleId

- **Field API Name:** `KQ_VehicleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleId

### Latitude

- **Field API Name:** `ssot__Latitude__c`
- **Data Type:** DOUBLE
- **Description:** The latitude of the vehicle's location when a telematics event is generated.

### Longitude

- **Field API Name:** `ssot__Longitude__c`
- **Data Type:** DOUBLE
- **Description:** The longitude of the vehicle's location when a telematics event is generated.

### OdometerReadingNumber

- **Field API Name:** `ssot__OdometerReadingNumber__c`
- **Data Type:** DOUBLE
- **Description:** The odometer reading of the vehicle when a telematics event is generated.

### OdometerReadingUomId

- **Field API Name:** `ssot__OdometerReadingUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for a vehicle's odometer reading.

### Priority

- **Field API Name:** `ssot__Priority__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the priority.

### SentDateTime

- **Field API Name:** `ssot__SentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the sent date time.

### SpeedNumber

- **Field API Name:** `ssot__SpeedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The speed of a vehicle when a telematics event is generated.

### SpeedUomId

- **Field API Name:** `ssot__SpeedUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for a vehicle's speed.

### TelematicsProviderId

- **Field API Name:** `ssot__TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TriggeredDateTime

- **Field API Name:** `ssot__TriggeredDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the triggered date time.

### VehicleId

- **Field API Name:** `ssot__VehicleId__c`
- **Data Type:** TEXT
- **Description:** The ID of a vehicle for which a telematics event is generated.
