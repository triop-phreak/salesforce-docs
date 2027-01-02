---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2d4a3c6091bb63fe6bb3979d89aca5a1735119ce85bd7a224e8d63256dd337a
title: Asset DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-asset_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-asset_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03718d942285c732c178882692a4b3597b8aef0dea3d6c8e94a7c1c850787b26
products:
  - Data 360
---
# Asset DLO Mappings

The Asset object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Asset](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Asset_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Asset DMO Object
The Asset DLO is mapped to the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-assetdmo-dmo.md).


![Mapping diagram for Asset DLO to Asset DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Asset_to_AssetDmo_def_v3.svg '{"class": "image-lg"}')
* The Asset DLO field **AccountId** maps to the Asset DMO Object **BillToAccountId** field.
* The Asset DLO field **AssetLevel** maps to the Asset DMO Object **AssetLevelNumber** field.
* The Asset DLO field **AssetProvidedById** maps to the Asset DMO Object **SupplierAccountId** field.
* The Asset DLO field **AssetServicedById** maps to the Asset DMO Object **ServicerAccountId** field.
* The Asset DLO field **Availability** maps to the Asset DMO Object **AvailablePercent** field.
* The Asset DLO field **AverageUptimePerDay** maps to the Asset DMO Object **AverageUptimePerDayMinutesQuantity** field.
* The Asset DLO field **ConsequenceOfFailure** maps to the Asset DMO Object **CnsqncOfAssetFailure** field.
* The Asset DLO field **CreatedById** maps to the Asset DMO Object **CreatedById** field.
* The Asset DLO field **CreatedDate** maps to the Asset DMO Object **CreatedDate** field.
* The Asset DLO field **ContactId** maps to the Asset DMO Object **AccountContactId** field.
* The Asset DLO field **ContactId** maps to the Asset DMO Object **PrimaryContactId** field.
* The Asset DLO field **CurrentQuantity** maps to the Asset DMO Object **CurrentQuantity** field.
* The Asset DLO field **DataSource** maps to the Asset DMO Object **DataSourceId** field.
* The Asset DLO field **DataSourceObject** maps to the Asset DMO Object **DataSourceObjectId** field.
* The Asset DLO field **Description** maps to the Asset DMO Object **Description** field.
* The Asset DLO field **DigitalAssetStatus** maps to the Asset DMO Object **DigitalAssetStatus** field.
* The Asset DLO field **ExternalIdentifier** maps to the Asset DMO Object **ExternalRecordId** field.
* The Asset DLO field **GeocodeAccuracy** maps to the Asset DMO Object **GeocodeAccuracyType** field.
* The Asset DLO field **Id** maps to the Asset DMO Object **Id** field.
* The Asset DLO field **InstallDate** maps to the Asset DMO Object **InstallDateTime** field.
* The Asset DLO field **IsCompetitorProduct** maps to the Asset DMO Object **IsCompetitorAsset** field.
* The Asset DLO field **IsDeleted** maps to the Asset DMO Object **IsDeleted** field.
* The Asset DLO field **IsInternal** maps to the Asset DMO Object **IsInternal** field.
* The Asset DLO field **Is_It_Hardware_Asset** maps to the Asset DMO Object **IsItHardwareAsset** field.
* The Asset DLO field **LastModifiedById** maps to the Asset DMO Object **LastModifiedById** field.
* The Asset DLO field **LastModifiedDate** maps to the Asset DMO Object **LastModifiedDate** field.
* The Asset DLO field **Latitude** maps to the Asset DMO Object **Latitude** field.
* The Asset DLO field **LifecycleEndDate** maps to the Asset DMO Object **LifecycleEndDate** field.
* The Asset DLO field **LifecycleStartDate** maps to the Asset DMO Object **LifecycleStartDate** field.
* The Asset DLO field **LocationId** maps to the Asset DMO Object **LocationId** field.
* The Asset DLO field **Longitude** maps to the Asset DMO Object **Longitude** field.
* The Asset DLO field **ManufactureDate** maps to the Asset DMO Object **ManufactureDate** field.
* The Asset DLO field **MeanTimeBetweenFailures** maps to the Asset DMO Object **MeanTimeBetweenFailuresHour** field.
* The Asset DLO field **MeanTimeToRepair** maps to the Asset DMO Object **MeanTimeToRepairHour** field.
* The Asset DLO field **Name** maps to the Asset DMO Object **NameInterfaceField** field.
* The Asset DLO field **ParentId** maps to the Asset DMO Object **ParentAssetId** field.
* The Asset DLO field **Price** maps to the Asset DMO Object **PriceAmount** field.
* The Asset DLO field **Product2Id** maps to the Asset DMO Object **ProductId** field.
* The Asset DLO field **ProductCode** maps to the Asset DMO Object **ProductCodeText** field.
* The Asset DLO field **ProductFamily** maps to the Asset DMO Object **ProductFamilyName** field.
* The Asset DLO field **ProductDescription** maps to the Asset DMO Object **ProductDescription** field.
* The Asset DLO field **PurchaseDate** maps to the Asset DMO Object **PurchaseDate** field.
* The Asset DLO field **Quantity** maps to the Asset DMO Object **AssetQuantity** field.
* The Asset DLO field **Reliability** maps to the Asset DMO Object **ExpectedUptimePercent** field.
* The Asset DLO field **RenewalTerm** maps to the Asset DMO Object **RenewalTermNumber** field.
* The Asset DLO field **RenewalTermUnit** maps to the Asset DMO Object **RenewalTermUom** field.
* The Asset DLO field **RootAssetId** maps to the Asset DMO Object **RootAssetId** field.
* The Asset DLO field **SerialNumber** maps to the Asset DMO Object **SerialNumber** field.
* The Asset DLO field **Status** maps to the Asset DMO Object **AssetStatus** field.
* The Asset DLO field **StatusReason** maps to the Asset DMO Object **DigitalAssetStatusReason** field.
* The Asset DLO field **StockKeepingUnit** maps to the Asset DMO Object **StockKeepingUnit** field.
* The Asset DLO field **SumDowntime** maps to the Asset DMO Object **DowntimeSumQuantity** field.
* The Asset DLO field **SumUnplannedDowntime** maps to the Asset DMO Object **UnplannedDowntimeSumQuantity** field.
* The Asset DLO field **SystemModstamp** maps to the Asset DMO Object **SystemModstamp** field.
* The Asset DLO field **UptimeRecordEnd** maps to the Asset DMO Object **UptimeRecordEndDateTime** field.
* The Asset DLO field **UptimeRecordStart** maps to the Asset DMO Object **UptimeRecordStartDateTime** field.
* The Asset DLO field **Uuid** maps to the Asset DMO Object **UniqueIdentifier** field.
* The Asset DLO field **VehicleId** maps to the Asset DMO Object **VehicleId** field.
* The Asset DLO field **OwnerId** maps to the Asset DMO Object **OwnerUserId** field.
* The Asset DLO field **StatusCategory** maps to the Asset DMO Object **StatusCategory** field.
* The Asset DLO field **UsageEndDate** maps to the Asset DMO Object **UsageEndDateTime** field.
