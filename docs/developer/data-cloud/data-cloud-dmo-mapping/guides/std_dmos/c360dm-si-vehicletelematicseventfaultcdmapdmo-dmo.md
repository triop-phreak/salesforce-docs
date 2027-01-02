---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 292f1514e127d41525cc364b9c3966685f3ba1069b3a69f205e9ff6447fc2b79
title: Vehicle Telematics Event Fault Cd Map DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vehicletelematicseventfaultcdmapdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicletelematicseventfaultcdmapdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a7ec6aee10c30d1c07f258410600374690a9b7bca67be54350dfa0e294c4878
products:
  - Data 360
---
# Vehicle Telematics Event Fault Cd Map DMO

## Object Properties

**Object API Name:** `ssot__VehicleTelematicsEventFaultCdMap__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **VehicleTelematicsEventId** has a FOREIGNKEY relationship with the [Vehicle Telematics Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicletelematicseventdmo-dmo.md) `Id` field.
- **FaultCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FaultCodeId](#faultcodeid)
- [FaultCodeSensorValuesText](#faultcodesensorvaluestext)
- [FaultResolutionDate](#faultresolutiondate)
- [FaultResolutionType](#faultresolutiontype)
- [FreezeFrameId](#freezeframeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FaultCodeId](#kq_faultcodeid)
- [KQ_Id](#kq_id)
- [KQ_VehicleTelematicsEventId](#kq_vehicletelematicseventid)
- [VehicleTelematicsEventId](#vehicletelematicseventid)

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

### FaultCodeId

- **Field API Name:** `ssot__FaultCodeId__c`
- **Data Type:** TEXT
- **Description:** The id of the fault codeset related to a fault event.

### FaultCodeSensorValuesText

- **Field API Name:** `ssot__FaultCodeSensorValuesText__c`
- **Data Type:** TEXT
- **Description:** The readings obtained from various sensors in the vehicle that help diagnose the underlying issue indicated by the DTC code.

### FaultResolutionDate

- **Field API Name:** `ssot__FaultResolutionDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the fault resolution date.

### FaultResolutionType

- **Field API Name:** `ssot__FaultResolutionType__c`
- **Data Type:** TEXT
- **Description:** The resolution type for a fault event.

### FreezeFrameId

- **Field API Name:** `ssot__FreezeFrameId__c`
- **Data Type:** TEXT
- **Description:** The Id of a snapshot of data. It's a snapshot of sensor or component readings (parameter values) captured at the moment when the electronic control unit detected a malfunction.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this VehicleTelematicsEventFaultCdMap record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FaultCodeId

- **Field API Name:** `KQ_FaultCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FaultCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_VehicleTelematicsEventId

- **Field API Name:** `KQ_VehicleTelematicsEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleTelematicsEventId

### VehicleTelematicsEventId

- **Field API Name:** `ssot__VehicleTelematicsEventId__c`
- **Data Type:** TEXT
- **Description:** The id of a Vehicle telematics fault event.
