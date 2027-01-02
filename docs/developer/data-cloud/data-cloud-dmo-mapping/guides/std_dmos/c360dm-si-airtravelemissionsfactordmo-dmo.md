---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b051f0fa658cc66bbd2d4a17e0ded4dbfdbd8d89b2e53ca18dcacb0ea7ca81a
title: Air Travel Emission Factor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-airtravelemissionsfactordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-airtravelemissionsfactordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81ca58d7407dcfc6c4fa631ceeab054fa2b038737894a0574a8365bf52400fb6
products:
  - Data 360
---
# Air Travel Emission Factor DMO

## Object Properties

**Object API Name:** `ssot__AirTravelEmissionsFactor__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.
- **DistanceUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Ch4PsgrKmLongHaulCo2eInKg](#ch4psgrkmlonghaulco2einkg)
- [Ch4PsgrKmMediumHaulCo2eInKg](#ch4psgrkmmediumhaulco2einkg)
- [Ch4PsgrKmShortHaulCo2eInKg](#ch4psgrkmshorthaulco2einkg)
- [Ch4PsgrMileLongHaulCo2eInKg](#ch4psgrmilelonghaulco2einkg)
- [Ch4PsgrMileMediumHaulCo2eInKg](#ch4psgrmilemediumhaulco2einkg)
- [Ch4PsgrMileShortHaulCo2eInKg](#ch4psgrmileshorthaulco2einkg)
- [Co2PsgrKmLongHaulInKg](#co2psgrkmlonghaulinkg)
- [Co2PsgrKmMediumHaulInKg](#co2psgrkmmediumhaulinkg)
- [Co2PsgrKmShortHaulInKg](#co2psgrkmshorthaulinkg)
- [Co2PsgrMileLongHaulInKg](#co2psgrmilelonghaulinkg)
- [Co2PsgrMileMediumHaulInKg](#co2psgrmilemediumhaulinkg)
- [Co2PsgrMileShortHaulInKg](#co2psgrmileshorthaulinkg)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DistanceUnitId](#distanceunitid)
- [EmissionFactorDataSourceName](#emissionfactordatasourcename)
- [EmissionFactorUpdateYear](#emissionfactorupdateyear)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DistanceUnitId](#kq_distanceunitid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [LongHaulMinimumDistanceNumber](#longhaulminimumdistancenumber)
- [MediumHaulMaximumDistanceNumber](#mediumhaulmaximumdistancenumber)
- [N2oPsgrKmLongHaulCo2eInKg](#n2opsgrkmlonghaulco2einkg)
- [N2oPsgrKmMediumHaulCo2eInKg](#n2opsgrkmmediumhaulco2einkg)
- [N2oPsgrKmShortHaulCo2eInKg](#n2opsgrkmshorthaulco2einkg)
- [N2oPsgrMileLongHaulCo2eInKg](#n2opsgrmilelonghaulco2einkg)
- [N2oPsgrMileMediumHaulCo2eInKg](#n2opsgrmilemediumhaulco2einkg)
- [N2oPsgrMileShortHaulCo2eInKg](#n2opsgrmileshorthaulco2einkg)
- [Name](#name)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShortHaulMaximumDistance](#shorthaulmaximumdistance)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Ch4PsgrKmLongHaulCo2eInKg

- **Field API Name:** `ssot__Ch4PsgrKmLongHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions per passenger-kilometer in CO2e from long-haul flights.

### Ch4PsgrKmMediumHaulCo2eInKg

- **Field API Name:** `ssot__Ch4PsgrKmMediumHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions per passenger-kilometer in CO2e from medium-haul flights.

### Ch4PsgrKmShortHaulCo2eInKg

- **Field API Name:** `ssot__Ch4PsgrKmShortHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions per passenger-kilometer in CO2e from short-haul flights.

### Ch4PsgrMileLongHaulCo2eInKg

- **Field API Name:** `ssot__Ch4PsgrMileLongHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions per passenger-mile in CO2e from long-haul flights.

### Ch4PsgrMileMediumHaulCo2eInKg

- **Field API Name:** `ssot__Ch4PsgrMileMediumHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions per passenger-mile in CO2e from medium-haul flights.

### Ch4PsgrMileShortHaulCo2eInKg

- **Field API Name:** `ssot__Ch4PsgrMileShortHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CH4 emissions per passenger-mile in CO2e from short-haul flights.

### Co2PsgrKmLongHaulInKg

- **Field API Name:** `ssot__Co2PsgrKmLongHaulInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions per passenger-kilometer from long-haul flights.

### Co2PsgrKmMediumHaulInKg

- **Field API Name:** `ssot__Co2PsgrKmMediumHaulInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions per passenger-kilometer from medium-haul flights.

### Co2PsgrKmShortHaulInKg

- **Field API Name:** `ssot__Co2PsgrKmShortHaulInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions per passenger-kilometer from short-haul flights.

### Co2PsgrMileLongHaulInKg

- **Field API Name:** `ssot__Co2PsgrMileLongHaulInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions per passenger-mile from long-haul flights.

### Co2PsgrMileMediumHaulInKg

- **Field API Name:** `ssot__Co2PsgrMileMediumHaulInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions per passenger-mile from medium-haul flights.

### Co2PsgrMileShortHaulInKg

- **Field API Name:** `ssot__Co2PsgrMileShortHaulInKg__c`
- **Data Type:** DOUBLE
- **Description:** The CO2 emissions per passenger-mile from short-haul flights.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DistanceUnitId

- **Field API Name:** `ssot__DistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for distances.

### EmissionFactorDataSourceName

- **Field API Name:** `ssot__EmissionFactorDataSourceName__c`
- **Data Type:** TEXT
- **Description:** The source of the reference data for the emissions factor.

### EmissionFactorUpdateYear

- **Field API Name:** `ssot__EmissionFactorUpdateYear__c`
- **Data Type:** TEXT
- **Description:** The year when the reference data for the emissions factor was most recently updated.

### ExternalIdentifier

- **Field API Name:** `ssot__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external ID of the emissions factor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The unique ID of the Air Travel Emissions Factor.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DistanceUnitId

- **Field API Name:** `KQ_DistanceUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DistanceUnitId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### LongHaulMinimumDistanceNumber

- **Field API Name:** `ssot__LongHaulMinimumDistanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The minimum distance of a long-haul flight that's adjusted according to the short-haul or medium-haul distances.

### MediumHaulMaximumDistanceNumber

- **Field API Name:** `ssot__MediumHaulMaximumDistanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum distance of a medium-haul flight.

### N2oPsgrKmLongHaulCo2eInKg

- **Field API Name:** `ssot__N2oPsgrKmLongHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions per passenger-kilometer in CO2e from long-haul flights.

### N2oPsgrKmMediumHaulCo2eInKg

- **Field API Name:** `ssot__N2oPsgrKmMediumHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions per passenger-kilometer in CO2e from medium-haul flights.

### N2oPsgrKmShortHaulCo2eInKg

- **Field API Name:** `ssot__N2oPsgrKmShortHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions per passenger-kilometer in CO2e from short-haul flights.

### N2oPsgrMileLongHaulCo2eInKg

- **Field API Name:** `ssot__N2oPsgrMileLongHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions per passenger-mile in CO2e from long-haul flights.

### N2oPsgrMileMediumHaulCo2eInKg

- **Field API Name:** `ssot__N2oPsgrMileMediumHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions per passenger-mile in CO2e from medium-haul flights.

### N2oPsgrMileShortHaulCo2eInKg

- **Field API Name:** `ssot__N2oPsgrMileShortHaulCo2eInKg__c`
- **Data Type:** DOUBLE
- **Description:** The N2O emissions per passenger-mile in CO2e from short-haul flights.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Air Travel Emissions Factor record.

### ReferenceDataLoadLogId

- **Field API Name:** `ssot__ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The load-log data for the reference data that's associated with the Air Travel Emissions Factor.

### ShortHaulMaximumDistance

- **Field API Name:** `ssot__ShortHaulMaximumDistance__c`
- **Data Type:** DOUBLE
- **Description:** The maximum distance of a short-haul flight.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ssot__ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the emissions factor record can be locked from dataset updates (true) or not (false).
