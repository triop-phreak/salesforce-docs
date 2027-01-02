---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25d06d3d230190beb9ac4d685f040e69f0642d4a66e14e25cc748f1806a69247
title: Asset Telematics Event Fault Cd Mapping DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assettelematicseventfaultcdmappingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assettelematicseventfaultcdmappingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcae6adae4e1fdbeaba34a8b2af3610f1c727241bd43bccf8fabcb1958bcaeb5
products:
  - Data 360
---
# Asset Telematics Event Fault Cd Mapping DMO

## Object Properties

**Object API Name:** `ssot__AssetTelematicsEventFaultCdMapping__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FaultCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **AssetTelematicsEventId** has a FOREIGNKEY relationship with the [Asset Telematics Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assettelematicseventdmo-dmo.md) `Id` field.


## Fields

- [AssetTelematicsEventId](#assettelematicseventid)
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
- [KQ_AssetTelematicsEventId](#kq_assettelematicseventid)
- [KQ_FaultCodeId](#kq_faultcodeid)
- [KQ_Id](#kq_id)

### AssetTelematicsEventId

- **Field API Name:** `ssot__AssetTelematicsEventId__c`
- **Data Type:** TEXT
- **Description:** The id of a telematics fault event.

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
- **Description:** Alphanumeric string representing the fault code sensor values text.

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
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this AssetTelematicsEventFaultCdMapping record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetTelematicsEventId

- **Field API Name:** `KQ_AssetTelematicsEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetTelematicsEventId

### KQ_FaultCodeId

- **Field API Name:** `KQ_FaultCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FaultCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
