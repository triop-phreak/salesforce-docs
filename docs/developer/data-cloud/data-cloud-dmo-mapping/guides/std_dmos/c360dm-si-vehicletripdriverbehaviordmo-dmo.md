---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dce01926236814cb68c79556751834ba4f33c8fd27b21f4d4901e748448e0dbf
title: Vehicle Trip Driver Behavior DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vehicletripdriverbehaviordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicletripdriverbehaviordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 627157722b019299a5b245cbc406ea533ba06c52910691687be866e8b6364539
products:
  - Data 360
---
# Vehicle Trip Driver Behavior DMO

## Object Properties

**Object API Name:** `ssot__VehicleTripDriverBehavior__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssetParticipantId** has a FOREIGNKEY relationship with the [Asset Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetparticipantdmo-dmo.md) `Id` field.
- **TelematicsProviderId** has a FOREIGNKEY relationship with the [Telematics Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telematicsproviderdmo-dmo.md) `Id` field.
- **SpeedUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **VehicleTripId** has a FOREIGNKEY relationship with the [Vehicle Trip DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicletripdmo-dmo.md) `Id` field.


## Fields

- [AssetOperationStyle](#assetoperationstyle)
- [AssetParticipantId](#assetparticipantid)
- [BrakingStyle](#brakingstyle)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CollisionCount](#collisioncount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HasGeofenceCrossed](#hasgeofencecrossed)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsIdle](#isidle)
- [IsSmoking](#issmoking)
- [IsUsingPhone](#isusingphone)
- [KQ_AssetParticipantId](#kq_assetparticipantid)
- [KQ_Id](#kq_id)
- [KQ_SpeedUomId](#kq_speeduomid)
- [KQ_TelematicsProviderId](#kq_telematicsproviderid)
- [KQ_VehicleTripId](#kq_vehicletripid)
- [MaximumEngineRPMNumber](#maximumenginerpmnumber)
- [MaximumSpeedNumber](#maximumspeednumber)
- [OperationShiftPartCount](#operationshiftpartcount)
- [OperatorId](#operatorid)
- [SpeedUomId](#speeduomid)
- [TelematicsProviderId](#telematicsproviderid)
- [VehicleTripId](#vehicletripid)

### AssetOperationStyle

- **Field API Name:** `ssot__AssetOperationStyle__c`
- **Data Type:** TEXT
- **Description:** The operation style of an asset operator.

### AssetParticipantId

- **Field API Name:** `ssot__AssetParticipantId__c`
- **Data Type:** TEXT
- **Description:** The Id of the asset participant who is an asset operator.

### BrakingStyle

- **Field API Name:** `ssot__BrakingStyle__c`
- **Data Type:** TEXT
- **Description:** The braking style of a driver during a trip.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CollisionCount

- **Field API Name:** `ssot__CollisionCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of collisions during a trip.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HasGeofenceCrossed

- **Field API Name:** `ssot__HasGeofenceCrossed__c`
- **Data Type:** TEXT
- **Description:** Whether the geofence was crossed (true) or not (false) during a trip.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this VehicleTripDriverBehavior record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsIdle

- **Field API Name:** `ssot__IsIdle__c`
- **Data Type:** TEXT
- **Description:** Whether the asset operator was idle during an operation (true) or not (false).

### IsSmoking

- **Field API Name:** `ssot__IsSmoking__c`
- **Data Type:** TEXT
- **Description:** Whether the asset operator was smoking during an operation (true) or not (false).

### IsUsingPhone

- **Field API Name:** `ssot__IsUsingPhone__c`
- **Data Type:** TEXT
- **Description:** Whether the asset operator was using phone during an operation (true) or not (false).

### KQ_AssetParticipantId

- **Field API Name:** `KQ_AssetParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetParticipantId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SpeedUomId

- **Field API Name:** `KQ_SpeedUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SpeedUomId

### KQ_TelematicsProviderId

- **Field API Name:** `KQ_TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TelematicsProviderId

### KQ_VehicleTripId

- **Field API Name:** `KQ_VehicleTripId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleTripId

### MaximumEngineRPMNumber

- **Field API Name:** `ssot__MaximumEngineRPMNumber__c`
- **Data Type:** DOUBLE
- **Description:** The engine RPM reading of a vehicle during a trip.

### MaximumSpeedNumber

- **Field API Name:** `ssot__MaximumSpeedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum speed of a vehicle during a trip.

### OperationShiftPartCount

- **Field API Name:** `ssot__OperationShiftPartCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of parts in a single shift of an asset operation.

### OperatorId

- **Field API Name:** `ssot__OperatorId__c`
- **Data Type:** TEXT
- **Description:** The id of the operator who is operating on the asset.

### SpeedUomId

- **Field API Name:** `ssot__SpeedUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the speed of a vehicle.

### TelematicsProviderId

- **Field API Name:** `ssot__TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.

### VehicleTripId

- **Field API Name:** `ssot__VehicleTripId__c`
- **Data Type:** TEXT
- **Description:** The id of the asset operation.
