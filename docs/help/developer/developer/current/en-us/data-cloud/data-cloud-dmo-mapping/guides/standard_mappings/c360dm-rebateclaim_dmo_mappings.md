---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c4af4d2d3516cf5ba7aae22f71fd9becb5b80bedfdd2510ac2063930339c90c
title: RebateClaim DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-rebateclaim_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-rebateclaim_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23e765ea53b7e4f946197dea2779279bf12c232f225d627b3f8b844376fdf735
products:
  - Data 360
---
# RebateClaim DLO Mappings

The RebateClaim object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for RebateClaim](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/RebateClaim_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the RebateClaim DMO Object
The RebateClaim DLO is mapped to the [RebateClaim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-rebateclaimdmo-dmo.md).


![Mapping diagram for RebateClaim DLO to RebateClaim DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/RebateClaim_to_RebateClaimDmo_def_v3.svg '{"class": "image-lg"}')
* The RebateClaim DLO field **ApprovedAmount** maps to the RebateClaim DMO Object **ApprovedAmount** field.
* The RebateClaim DLO field **CalculatedAmount** maps to the RebateClaim DMO Object **CalculatedAmount** field.
* The RebateClaim DLO field **ClaimAmount** maps to the RebateClaim DMO Object **ClaimAmount** field.
* The RebateClaim DLO field **ClaimDate** maps to the RebateClaim DMO Object **ClaimDateTime** field.
* The RebateClaim DLO field **ClaimType** maps to the RebateClaim DMO Object **ClaimType** field.
* The RebateClaim DLO field **ClaimedByAccountNumber** maps to the RebateClaim DMO Object **ClaimedByAccountReferenceNumber** field.
* The RebateClaim DLO field **DataSourceObject** maps to the RebateClaim DMO Object **DataSourceObjectId** field.
* The RebateClaim DLO field **DataSource** maps to the RebateClaim DMO Object **DataSourceId** field.
* The RebateClaim DLO field **Description** maps to the RebateClaim DMO Object **Description** field.
* The RebateClaim DLO field **Id** maps to the RebateClaim DMO Object **Id** field.
* The RebateClaim DLO field **ParticipatingAccountId** maps to the RebateClaim DMO Object **ParticipatingAccountId** field.
* The RebateClaim DLO field **ParticipatingAccountNumber** maps to the RebateClaim DMO Object **ParticipatingAccountReferenceNumber** field.
* The RebateClaim DLO field **ProcessingStatusMessage** maps to the RebateClaim DMO Object **ProcessingStatusMessageText** field.
* The RebateClaim DLO field **ProcessingStatus** maps to the RebateClaim DMO Object **RebateClaimProcessingStatus** field.
* The RebateClaim DLO field **ProductCode** maps to the RebateClaim DMO Object **ProductCodeText** field.
* The RebateClaim DLO field **ProductId** maps to the RebateClaim DMO Object **ProductId** field.
* The RebateClaim DLO field **Quantity** maps to the RebateClaim DMO Object **Quantity** field.
* The RebateClaim DLO field **SalePricePerUnit** maps to the RebateClaim DMO Object **SaleUnitPriceAmount** field.
* The RebateClaim DLO field **ShipDate** maps to the RebateClaim DMO Object **ShipDateTime** field.
* The RebateClaim DLO field **TotalAdjustmentAmount** maps to the RebateClaim DMO Object **TotalAdjustmentAmount** field.
* The RebateClaim DLO field **ClaimedByAccountId** maps to the RebateClaim DMO Object **ClaimedByAccountId** field.
* The RebateClaim DLO field **VehicleId** maps to the RebateClaim DMO Object **VehicleId** field.
* The RebateClaim DLO field **OwnerId** maps to the RebateClaim DMO Object **OwnerId** field.
* The RebateClaim DLO field **Name** maps to the RebateClaim DMO Object **NameInterfaceField** field.
* The RebateClaim DLO field **ReferencePricePerUnit** maps to the RebateClaim DMO Object **ReferenceUnitPriceAmount** field.
* The RebateClaim DLO field **ResalePricePerUnit** maps to the RebateClaim DMO Object **RetailUnitPriceAmount** field.
