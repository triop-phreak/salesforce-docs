---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f86bf952449c3be7bd46b85ed69885150d6875300cf3532d3eae4116818d5484
title: Asset Operation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetoperationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetoperationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 467bdcb74969cbe0baa49acd4cec2e8863d2dc88608e29ec395a3bd22f66bf5f
products:
  - Data 360
---
# Asset Operation DMO

## Object Properties

**Object API Name:** `ssot__AssetOperation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **TelematicsProviderId** has a FOREIGNKEY relationship with the [Telematics Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telematicsproviderdmo-dmo.md) `Id` field.
- **RunDurationUnitofMeasure** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **PauseDurationUnitofMeasure** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **IdleDurationUnitofMeasure** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [AssetCategory](#assetcategory)
- [AssetId](#assetid)
- [AssetUniqueId](#assetuniqueid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IdleDurationQuantity](#idledurationquantity)
- [IdleDurationUnitofMeasure](#idledurationunitofmeasure)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_Id](#kq_id)
- [KQ_IdleDurationUnitofMeasure](#kq_idledurationunitofmeasure)
- [KQ_PauseDurationUnitofMeasure](#kq_pausedurationunitofmeasure)
- [KQ_RunDurationUnitofMeasure](#kq_rundurationunitofmeasure)
- [KQ_TelematicsProviderId](#kq_telematicsproviderid)
- [OperatorId](#operatorid)
- [PauseDurationQuantity](#pausedurationquantity)
- [PauseDurationUnitofMeasure](#pausedurationunitofmeasure)
- [RunDurationQuantity](#rundurationquantity)
- [RunDurationUnitofMeasure](#rundurationunitofmeasure)
- [ShiftEndTime](#shiftendtime)
- [ShiftId](#shiftid)
- [ShiftStartTime](#shiftstarttime)
- [TelematicsProviderId](#telematicsproviderid)

### AssetCategory

- **Field API Name:** `ssot__AssetCategory__c`
- **Data Type:** TEXT
- **Description:** The type of the Asset for which telematics data is being captured, possbile values are: Vehicle, Generator, Airplane, Harvester.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The salesforce asset id which is associated with the asset operation record.

### AssetUniqueId

- **Field API Name:** `ssot__AssetUniqueId__c`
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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssetOperation record. Maximum size is 15 characters.

### IdleDurationQuantity

- **Field API Name:** `ssot__IdleDurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The duration for which the operation was idle.

### IdleDurationUnitofMeasure

- **Field API Name:** `ssot__IdleDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** The Unit in which the idle duration is measured.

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

### KQ_IdleDurationUnitofMeasure

- **Field API Name:** `KQ_IdleDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IdleDurationUnitofMeasure

### KQ_PauseDurationUnitofMeasure

- **Field API Name:** `KQ_PauseDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PauseDurationUnitofMeasure

### KQ_RunDurationUnitofMeasure

- **Field API Name:** `KQ_RunDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RunDurationUnitofMeasure

### KQ_TelematicsProviderId

- **Field API Name:** `KQ_TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TelematicsProviderId

### OperatorId

- **Field API Name:** `ssot__OperatorId__c`
- **Data Type:** TEXT
- **Description:** This value indicates the type of portal for the role: - None: Salesforce application role. - CustomerPortal: Customer portal role. - Partner: partner portal role.

### PauseDurationQuantity

- **Field API Name:** `ssot__PauseDurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The Duration when the operation was stopped.

### PauseDurationUnitofMeasure

- **Field API Name:** `ssot__PauseDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** The Unit in which the pause duration is measured.

### RunDurationQuantity

- **Field API Name:** `ssot__RunDurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The Duration for which the operation was running.

### RunDurationUnitofMeasure

- **Field API Name:** `ssot__RunDurationUnitofMeasure__c`
- **Data Type:** TEXT
- **Description:** The Unit in which the run duration is measured.

### ShiftEndTime

- **Field API Name:** `ssot__ShiftEndTime__c`
- **Data Type:** DATETIME
- **Description:** The End date and time of the operation shift.

### ShiftId

- **Field API Name:** `ssot__ShiftId__c`
- **Data Type:** TEXT
- **Description:** The id of the shift associated with asset operation.

### ShiftStartTime

- **Field API Name:** `ssot__ShiftStartTime__c`
- **Data Type:** DATETIME
- **Description:** The Start date and time of the operation shift.

### TelematicsProviderId

- **Field API Name:** `ssot__TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.
