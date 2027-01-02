---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 522424f526f28e55486a949efd59c1cbe6f41d2db5713a595417db3b0c294e62
title: WorkOrder DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-workorder_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-workorder_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df0e0cefc977b3ecd45d09507f39079b9bd6e68286f9c9adbe765ee461283929
products:
  - Data 360
---
# WorkOrder DLO Mappings

The WorkOrder object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for WorkOrder](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/WorkOrder_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the WorkOrder DMO Object
The WorkOrder DLO is mapped to the [WorkOrder DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-workorderdmo-dmo.md).


![Mapping diagram for WorkOrder DLO to WorkOrder DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/WorkOrder_to_WorkOrderDmo_def_v3.svg '{"class": "image-lg"}')
* The WorkOrder DLO field **AccountId** maps to the WorkOrder DMO Object **AccountId** field.
* The WorkOrder DLO field **AssetId** maps to the WorkOrder DMO Object **AssetId** field.
* The WorkOrder DLO field **AssetWarrantyId** maps to the WorkOrder DMO Object **AssetWarrantyTermId** field.
* The WorkOrder DLO field **BusinessHoursId** maps to the WorkOrder DMO Object **OperatingHoursId** field.
* The WorkOrder DLO field **CaseId** maps to the WorkOrder DMO Object **CaseId** field.
* The WorkOrder DLO field **ContactId** maps to the WorkOrder DMO Object **AccountContactId** field.
* The WorkOrder DLO field **CreatedById** maps to the WorkOrder DMO Object **CreatedById** field.
* The WorkOrder DLO field **CreatedDate** maps to the WorkOrder DMO Object **CreatedDate** field.
* The WorkOrder DLO field **DataSourceObject** maps to the WorkOrder DMO Object **DataSourceObjectId** field.
* The WorkOrder DLO field **DataSource** maps to the WorkOrder DMO Object **DataSourceId** field.
* The WorkOrder DLO field **Description** maps to the WorkOrder DMO Object **Description** field.
* The WorkOrder DLO field **Discount** maps to the WorkOrder DMO Object **DiscountPercent** field.
* The WorkOrder DLO field **Duration** maps to the WorkOrder DMO Object **DurationQuantity** field.
* The WorkOrder DLO field **DurationInMinutes** maps to the WorkOrder DMO Object **DurationInMinutes** field.
* The WorkOrder DLO field **DurationType** maps to the WorkOrder DMO Object **DurationUomid** field.
* The WorkOrder DLO field **EndDate** maps to the WorkOrder DMO Object **EndDateTime** field.
* The WorkOrder DLO field **GeocodeAccuracy** maps to the WorkOrder DMO Object **GeocodeAccuracy** field.
* The WorkOrder DLO field **GrandTotal** maps to the WorkOrder DMO Object **GrandTotalAmount** field.
* The WorkOrder DLO field **Id** maps to the WorkOrder DMO Object **Id** field.
* The WorkOrder DLO field **IsClosed** maps to the WorkOrder DMO Object **IsClosed** field.
* The WorkOrder DLO field **IsGeneratedFromMaintenancePlan** maps to the WorkOrder DMO Object **IsGeneratedFromMaintenancePlan** field.
* The WorkOrder DLO field **IsStopped** maps to the WorkOrder DMO Object **IsMilestoneCountdownStopped** field.
* The WorkOrder DLO field **LastModifiedById** maps to the WorkOrder DMO Object **LastModifiedById** field.
* The WorkOrder DLO field **LastModifiedDate** maps to the WorkOrder DMO Object **LastModifiedDate** field.
* The WorkOrder DLO field **LineItemCount** maps to the WorkOrder DMO Object **LineItemCount** field.
* The WorkOrder DLO field **LocationId** maps to the WorkOrder DMO Object **LocationId** field.
* The WorkOrder DLO field **MilestoneStatus** maps to the WorkOrder DMO Object **MilestoneStatusCode** field.
* The WorkOrder DLO field **MinimumCrewSize** maps to the WorkOrder DMO Object **MinimumCrewSizeNumber** field.
* The WorkOrder DLO field **OwnerId** maps to the WorkOrder DMO Object **OwnerId** field.
* The WorkOrder DLO field **ParentWorkOrderId** maps to the WorkOrder DMO Object **ParentWorkOrderId** field.
* The WorkOrder DLO field **ProcessType** maps to the WorkOrder DMO Object **ProcessType** field.
* The WorkOrder DLO field **Pricebook2Id** maps to the WorkOrder DMO Object **PriceBookId** field.
* The WorkOrder DLO field **Priority** maps to the WorkOrder DMO Object **WorkOrderPriority** field.
* The WorkOrder DLO field **ProductServiceCampaignId** maps to the WorkOrder DMO Object **ProductServiceCampaignId** field.
* The WorkOrder DLO field **ProductServiceCampaignItemId** maps to the WorkOrder DMO Object **ProductServiceCampaignItemId** field.
* The WorkOrder DLO field **RecommendedCrewSize** maps to the WorkOrder DMO Object **RecommendedCrewSizeNumber** field.
* The WorkOrder DLO field **RootWorkOrderId** maps to the WorkOrder DMO Object **RootWorkOrderId** field.
* The WorkOrder DLO field **ServiceAppointmentCount** maps to the WorkOrder DMO Object **ServiceAppointmentCount** field.
* The WorkOrder DLO field **ServiceContractId** maps to the WorkOrder DMO Object **ContractId** field.
* The WorkOrder DLO field **ServiceReportLanguage** maps to the WorkOrder DMO Object **ServiceReportLanguage** field.
* The WorkOrder DLO field **ServiceTerritoryId** maps to the WorkOrder DMO Object **ServiceTerritoryId** field.
* The WorkOrder DLO field **SlaExitDate** maps to the WorkOrder DMO Object **EntitlementProcessEndDateTime** field.
* The WorkOrder DLO field **SlaStartDate** maps to the WorkOrder DMO Object **EntitlementProcessStartDateTime** field.
* The WorkOrder DLO field **StartDate** maps to the WorkOrder DMO Object **StartDateTime** field.
* The WorkOrder DLO field **StatusCategory** maps to the WorkOrder DMO Object **WorkOrderStatusCategory** field.
* The WorkOrder DLO field **Status** maps to the WorkOrder DMO Object **WorkOrderStatus** field.
* The WorkOrder DLO field **StopStartDate** maps to the WorkOrder DMO Object **MilestoneCountdownStopDateTime** field.
* The WorkOrder DLO field **Subject** maps to the WorkOrder DMO Object **SubjectText** field.
* The WorkOrder DLO field **SuggestedMaintenanceDate** maps to the WorkOrder DMO Object **SuggestedMaintenanceDateTime** field.
* The WorkOrder DLO field **SystemModstamp** maps to the WorkOrder DMO Object **SystemModstamp** field.
* The WorkOrder DLO field **Subtotal** maps to the WorkOrder DMO Object **SubTotalAmount** field.
* The WorkOrder DLO field **Tax** maps to the WorkOrder DMO Object **TaxAmount** field.
* The WorkOrder DLO field **TotalPrice** maps to the WorkOrder DMO Object **TotalPriceAmount** field.
* The WorkOrder DLO field **WorkOrderNumber** maps to the WorkOrder DMO Object **WorkOrderNumber** field.
* The WorkOrder DLO field **WorkTypeId** maps to the WorkOrder DMO Object **WorkTypeId** field.
