---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05d5d720bbd29aeb13c65e8cd4b92351e5a7504ce96e18e09228c2640714b6f6
title: ServicePoint DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-servicepoint_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-servicepoint_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e6097452321ce51ccf1cf6d735f67af353a6e5948a313d306f0a19c5db3f4ca
products:
  - Data 360
---
# ServicePoint DLO Mappings

The ServicePoint object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ServicePoint](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ServicePoint_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ServicePoint DMO Object
The ServicePoint DLO is mapped to the ServicePoint DMO.


![Mapping diagram for ServicePoint DLO to ServicePoint DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ServicePoint_to_ServicePointDmo_def_v3.svg '{"class": "image-lg"}')
* The ServicePoint DLO field **cdp_sys_record_currency** maps to the ServicePoint DMO Object **cdp_sys_record_currency** field.
* The ServicePoint DLO field **Id** maps to the ServicePoint DMO Object **Id** field.
* The ServicePoint DLO field **Name** maps to the ServicePoint DMO Object **ServicePointName** field.
* The ServicePoint DLO field **ExternalIdentifier** maps to the ServicePoint DMO Object **ExternalIdentifier** field.
* The ServicePoint DLO field **ServiceType** maps to the ServicePoint DMO Object **ServiceType** field.
* The ServicePoint DLO field **ActivationDate_Date** maps to the ServicePoint DMO Object **ActivationDate** field.
* The ServicePoint DLO field **AverageMonthlyUsage** maps to the ServicePoint DMO Object **AverageMonthlyUsageQuantity** field.
* The ServicePoint DLO field **DisconnectDate_Date** maps to the ServicePoint DMO Object **DisconnectDate** field.
* The ServicePoint DLO field **FieldServiceClass** maps to the ServicePoint DMO Object **FieldServiceClassName** field.
* The ServicePoint DLO field **InstallationType** maps to the ServicePoint DMO Object **InstallationType** field.
* The ServicePoint DLO field **LoadProfile** maps to the ServicePoint DMO Object **LoadProfileType** field.
* The ServicePoint DLO field **MarketIdentifier** maps to the ServicePoint DMO Object **MarketIdentifier** field.
* The ServicePoint DLO field **PremisesId** maps to the ServicePoint DMO Object **PremisesId** field.
* The ServicePoint DLO field **IsPremisesInfoOverridden_Boolean** maps to the ServicePoint DMO Object **IsPremisesInfoOverridden** field.
* The ServicePoint DLO field **ReconnectDate_Date** maps to the ServicePoint DMO Object **ReconnectDate** field.
* The ServicePoint DLO field **Status** maps to the ServicePoint DMO Object **Status** field.
* The ServicePoint DLO field **TemperatureArea** maps to the ServicePoint DMO Object **TemperatureAreaName** field.
* The ServicePoint DLO field **GasPressureArea** maps to the ServicePoint DMO Object **GasPressureAreaName** field.
* The ServicePoint DLO field **AirPressureArea** maps to the ServicePoint DMO Object **AirPressureAreaName** field.
* The ServicePoint DLO field **WaterPressureArea** maps to the ServicePoint DMO Object **WaterPressureAreaName** field.
* The ServicePoint DLO field **CalorificValueDistrict** maps to the ServicePoint DMO Object **CalorificValueDistrictName** field.
* The ServicePoint DLO field **UtilityProvider** maps to the ServicePoint DMO Object **UtilityProviderName** field.
* The ServicePoint DLO field **VoltageLevel** maps to the ServicePoint DMO Object **VoltageLevelName** field.
* The ServicePoint DLO field **Distributor** maps to the ServicePoint DMO Object **DistributorName** field.
* The ServicePoint DLO field **DisconnectReason** maps to the ServicePoint DMO Object **DisconnectReasonText** field.
* The ServicePoint DLO field **ReconnectReason** maps to the ServicePoint DMO Object **ReconnectReasonText** field.
* The ServicePoint DLO field **MeterReadInstructions** maps to the ServicePoint DMO Object **MeterReadInstructionDescription** field.
* The ServicePoint DLO field **IsOkToEnter_Boolean** maps to the ServicePoint DMO Object **IsOkToEnter** field.
* The ServicePoint DLO field **DistributionArea** maps to the ServicePoint DMO Object **DistributionAreaName** field.
* The ServicePoint DLO field **DataSource** maps to the ServicePoint DMO Object **DataSourceId** field.
* The ServicePoint DLO field **DataSourceObject** maps to the ServicePoint DMO Object **DataSourceObjectId** field.
* The ServicePoint DLO field **SfdcOrganizationId** maps to the ServicePoint DMO Object **InternalOrganizationId** field.
