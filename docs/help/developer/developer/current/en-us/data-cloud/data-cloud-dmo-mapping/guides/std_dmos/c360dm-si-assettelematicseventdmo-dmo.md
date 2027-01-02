---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a6ccf247242df6c7c0a0360c404c862ce3d42360edb3b1f1527ebddb792b0aa
title: Asset Telematics Event DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assettelematicseventdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assettelematicseventdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3da7e415befc1e87fff27248626c812999cae9cd850a216366446516ebc032de
products:
  - Data 360
---
# Asset Telematics Event DMO

## Object Properties

**Object API Name:** `ssot__AssetTelematicsEvent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **TelematicsProviderId** has a FOREIGNKEY relationship with the [Telematics Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telematicsproviderdmo-dmo.md) `Id` field.
- **RelatedEventId** has a FOREIGNKEY relationship with the [Asset Telematics Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assettelematicseventdmo-dmo.md) `Id` field.


## Fields

- [AmbientTemperatureNumber](#ambienttemperaturenumber)
- [AmbientTemperatureUOMId](#ambienttemperatureuomid)
- [AssetCategory](#assetcategory)
- [AssetHealthStatus](#assethealthstatus)
- [AssetId](#assetid)
- [AssetStatus](#assetstatus)
- [AssetTemperatureNumber](#assettemperaturenumber)
- [AssetTemperatureUOMId](#assettemperatureuomid)
- [AssetUniqueIdentifier](#assetuniqueidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EventCategory](#eventcategory)
- [EventSubType](#eventsubtype)
- [EventType](#eventtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_Id](#kq_id)
- [KQ_RelatedEventId](#kq_relatedeventid)
- [KQ_TelematicsProviderId](#kq_telematicsproviderid)
- [Latitude](#latitude)
- [Longitude](#longitude)
- [OutputPowerNumber](#outputpowernumber)
- [OutputPowerUOMId](#outputpoweruomid)
- [PressureLevelNumber](#pressurelevelnumber)
- [PressureLevelUOMId](#pressureleveluomid)
- [Priority](#priority)
- [RelatedEventId](#relatedeventid)
- [SentDateTime](#sentdatetime)
- [TelematicsProviderId](#telematicsproviderid)
- [TotalUsageNumber](#totalusagenumber)
- [TotalUsageUoM](#totalusageuom)
- [TriggeredDateTime](#triggereddatetime)
- [VibrationNumber](#vibrationnumber)
- [VibrationUOMId](#vibrationuomid)

### AmbientTemperatureNumber

- **Field API Name:** `ssot__AmbientTemperatureNumber__c`
- **Data Type:** DOUBLE
- **Description:** The temperature of the asset's environment or the air surrounding the asset when a telematics event is generated.

### AmbientTemperatureUOMId

- **Field API Name:** `ssot__AmbientTemperatureUOMId__c`
- **Data Type:** TEXT
- **Description:** The Ambient Temperature UOM in C or F.

### AssetCategory

- **Field API Name:** `ssot__AssetCategory__c`
- **Data Type:** TEXT
- **Description:** The type of the Asset for which telematics data is being captured, possbile values are: Vehicle, Generator, Airplane, Harvester.

### AssetHealthStatus

- **Field API Name:** `ssot__AssetHealthStatus__c`
- **Data Type:** TEXT
- **Description:** The current health status of an asset. For example, Green, Amber, Red: indicating the health of the asset/machine/equipment.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The salesforce asset id which is associated with the asset operation record.

### AssetStatus

- **Field API Name:** `ssot__AssetStatus__c`
- **Data Type:** TEXT
- **Description:** The status of an Asset with respect to its conversion from a product they purchased, to an asset they own. Example values include: Purchased, Shipped and Installed.

### AssetTemperatureNumber

- **Field API Name:** `ssot__AssetTemperatureNumber__c`
- **Data Type:** DOUBLE
- **Description:** Represnts the temperature reading of Asset while it is in operation.

### AssetTemperatureUOMId

- **Field API Name:** `ssot__AssetTemperatureUOMId__c`
- **Data Type:** TEXT
- **Description:** The Asset Temperature UOM in C or F.

### AssetUniqueIdentifier

- **Field API Name:** `ssot__AssetUniqueIdentifier__c`
- **Data Type:** TEXT
- **Description:** Represents unique serial number of the asset.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EventCategory

- **Field API Name:** `ssot__EventCategory__c`
- **Data Type:** TEXT
- **Description:** The category of the event. For example, Notification, Alert, Error.

### EventSubType

- **Field API Name:** `ssot__EventSubType__c`
- **Data Type:** TEXT
- **Description:** The sub type of the event. For example, Engine Fault Code, Geo-fence Entry/Exit, Route Deviation, Airbag Deployment.

### EventType

- **Field API Name:** `ssot__EventType__c`
- **Data Type:** TEXT
- **Description:** The type of the event. For example, Transmission, Engine Diagnostic, Geo Fencing, Safety and Security.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssetTelematicsEvent record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedEventId

- **Field API Name:** `KQ_RelatedEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedEventId

### KQ_TelematicsProviderId

- **Field API Name:** `KQ_TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TelematicsProviderId

### Latitude

- **Field API Name:** `ssot__Latitude__c`
- **Data Type:** DOUBLE
- **Description:** The current latitude of the moving asset.

### Longitude

- **Field API Name:** `ssot__Longitude__c`
- **Data Type:** DOUBLE
- **Description:** The current longitude of the moving asset.

### OutputPowerNumber

- **Field API Name:** `ssot__OutputPowerNumber__c`
- **Data Type:** DOUBLE
- **Description:** The output power produced by an Asset like Vehicle, Generator.

### OutputPowerUOMId

- **Field API Name:** `ssot__OutputPowerUOMId__c`
- **Data Type:** TEXT
- **Description:** The Output power UOM.

### PressureLevelNumber

- **Field API Name:** `ssot__PressureLevelNumber__c`
- **Data Type:** DOUBLE
- **Description:** The pressure level reading of Asset while it is in operation.

### PressureLevelUOMId

- **Field API Name:** `ssot__PressureLevelUOMId__c`
- **Data Type:** TEXT
- **Description:** The Pressure level UOM.

### Priority

- **Field API Name:** `ssot__Priority__c`
- **Data Type:** TEXT
- **Description:** The priority of the event. For example, High, Medium, Low.

### RelatedEventId

- **Field API Name:** `ssot__RelatedEventId__c`
- **Data Type:** TEXT
- **Description:** The id of the event which is related to this event.

### SentDateTime

- **Field API Name:** `ssot__SentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the event was sent.

### TelematicsProviderId

- **Field API Name:** `ssot__TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.

### TotalUsageNumber

- **Field API Name:** `ssot__TotalUsageNumber__c`
- **Data Type:** DOUBLE
- **Description:** The current total usage of an asset.

### TotalUsageUoM

- **Field API Name:** `ssot__TotalUsageUoM__c`
- **Data Type:** TEXT
- **Description:** The Current Total Usage UOM.

### TriggeredDateTime

- **Field API Name:** `ssot__TriggeredDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the event was triggered.

### VibrationNumber

- **Field API Name:** `ssot__VibrationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The Vibrations reading of Asset like motors, rotors,

### VibrationUOMId

- **Field API Name:** `ssot__VibrationUOMId__c`
- **Data Type:** TEXT
- **Description:** Represent the Vibration UOM.
