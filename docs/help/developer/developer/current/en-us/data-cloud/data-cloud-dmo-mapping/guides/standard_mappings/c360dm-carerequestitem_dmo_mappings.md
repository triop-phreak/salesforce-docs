---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8e16482fb6e59cfe6f4f39146ec2d42236deea6de13b6c8efd7e4ebb1164eb7
title: CareRequestItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-carerequestitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-carerequestitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c92bb6743cb8d3a117ad58545edac25c09df11e02c7a07a72419d8f744e6364
products:
  - Data 360
---
# CareRequestItem DLO Mappings

The CareRequestItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CareRequestItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequestItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CareRequestItem DMO Object
The CareRequestItem DLO is mapped to the [CareRequestItem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-carerequestitemdmo-dmo.md).


![Mapping diagram for CareRequestItem DLO to CareRequestItem DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequestItem_to_CareRequestItemDmo_def_v3.svg '{"class": "image-lg"}')
* The CareRequestItem DLO field **AmbulanceTransportDistance** maps to the CareRequestItem DMO Object **AmbulanceTransportDistanceNumber** field.
* The CareRequestItem DLO field **AmbulanceTransportReason** maps to the CareRequestItem DMO Object **AmbulanceTransportReason** field.
* The CareRequestItem DLO field **AmbulanceTransportType** maps to the CareRequestItem DMO Object **AmbulanceTransportType** field.
* The CareRequestItem DLO field **ApprovedLengthOfStay** maps to the CareRequestItem DMO Object **ApprovedLengthOfStayDayQuantity** field.
* The CareRequestItem DLO field **ApprovedLevelOfCare** maps to the CareRequestItem DMO Object **ApprovedLevelOfCare** field.
* The CareRequestItem DLO field **ApprovedQuantity** maps to the CareRequestItem DMO Object **MedicationApprovedQuantityNumber** field.
* The CareRequestItem DLO field **AuthApprovalIdentifier** maps to the CareRequestItem DMO Object **AuthorizationApprovalIdentifier** field.
* The CareRequestItem DLO field **AuthorizationRefIdentifier** maps to the CareRequestItem DMO Object **AuthorizationReferenceIdentifier** field.
* The CareRequestItem DLO field **CareRequestCaseId** maps to the CareRequestItem DMO Object **CareRequestCaseId** field.
* The CareRequestItem DLO field **CareRequestId** maps to the CareRequestItem DMO Object **CareRequestId** field.
* The CareRequestItem DLO field **ClinicalDetermination** maps to the CareRequestItem DMO Object **ClinicalDetermination** field.
* The CareRequestItem DLO field **ClinicalDeterminationNotes** maps to the CareRequestItem DMO Object **ClinicalDeterminationNotesText** field.
* The CareRequestItem DLO field **ClinicalDeterminationReasonId** maps to the CareRequestItem DMO Object **ClinicalDeterminationReasonId** field.
* The CareRequestItem DLO field **ClinicalServiceRequestId** maps to the CareRequestItem DMO Object **ClinicalServiceRequestId** field.
* The CareRequestItem DLO field **CodeDescription** maps to the CareRequestItem DMO Object **DeniedServiceCodeDescription** field.
* The CareRequestItem DLO field **CodeType** maps to the CareRequestItem DMO Object **ServiceCodeType** field.
* The CareRequestItem DLO field **CodeTypeIdentifier** maps to the CareRequestItem DMO Object **ServiceCodeTypeIdentifier** field.
* The CareRequestItem DLO field **CumulativeLengthOfStay** maps to the CareRequestItem DMO Object **LengthOfStayDays** field.
* The CareRequestItem DLO field **CurrentLevelOfCare** maps to the CareRequestItem DMO Object **CurrentLevelOfCare** field.
* The CareRequestItem DLO field **DataSource** maps to the CareRequestItem DMO Object **DataSourceId** field.
* The CareRequestItem DLO field **DataSourceObject** maps to the CareRequestItem DMO Object **DataSourceObjectId** field.
* The CareRequestItem DLO field **DecisionDate** maps to the CareRequestItem DMO Object **DecisionDateTime** field.
* The CareRequestItem DLO field **DeniedLevelOfCare** maps to the CareRequestItem DMO Object **DeniedLevelOfCare** field.
* The CareRequestItem DLO field **DeniedQuantity** maps to the CareRequestItem DMO Object **DeniedServiceQuantity** field.
* The CareRequestItem DLO field **FreeFormProcedureDescription** maps to the CareRequestItem DMO Object **FreeFormProcedureDescription** field.
* The CareRequestItem DLO field **HealthCareModifiedProcedureObject** maps to the CareRequestItem DMO Object **ModifiedProcedureCodeSetObject** field.
* The CareRequestItem DLO field **HealthCareProcedureObject** maps to the CareRequestItem DMO Object **ProcedureCodeSetObject** field.
* The CareRequestItem DLO field **Id** maps to the CareRequestItem DMO Object **Id** field.
* The CareRequestItem DLO field **ModifiedCodeDescription** maps to the CareRequestItem DMO Object **ModifiedCodeDescription** field.
* The CareRequestItem DLO field **ModifiedCodeIdentifier** maps to the CareRequestItem DMO Object **ModifiedCodeIdentifierText** field.
* The CareRequestItem DLO field **ModifiedCodeType** maps to the CareRequestItem DMO Object **ModifiedCodeType** field.
* The CareRequestItem DLO field **ModifiedCodeTypeIdentifier** maps to the CareRequestItem DMO Object **ModifiedCodeTypeIdentifierText** field.
* The CareRequestItem DLO field **ModifiedLevelOfCare** maps to the CareRequestItem DMO Object **ModifiedLevelOfCare** field.
* The CareRequestItem DLO field **ModifiedProcedureCodeId** maps to the CareRequestItem DMO Object **ModifiedProcedureCodeId** field.
* The CareRequestItem DLO field **ModifiedProcedureCodeSetId** maps to the CareRequestItem DMO Object **ModifiedProcedureCodeSetId** field.
* The CareRequestItem DLO field **ModifiedQuantity** maps to the CareRequestItem DMO Object **MedicationRequestModifiedQuantityNumber** field.
* The CareRequestItem DLO field **Modifier2** maps to the CareRequestItem DMO Object **ModifiedServiceCodeModifier2** field.
* The CareRequestItem DLO field **Modifier2Description** maps to the CareRequestItem DMO Object **ModifiedServiceCodeModifier2Desc** field.
* The CareRequestItem DLO field **Modifier3** maps to the CareRequestItem DMO Object **ModifiedServiceCodModifier3** field.
* The CareRequestItem DLO field **Modifier3Description** maps to the CareRequestItem DMO Object **ModifiedServiceCodeModifier3Desc** field.
* The CareRequestItem DLO field **Modifier4** maps to the CareRequestItem DMO Object **ModifiedServiceCodeModifier4** field.
* The CareRequestItem DLO field **Modifier4Description** maps to the CareRequestItem DMO Object **ModifiedServiceCodeModifier4Desc** field.
* The CareRequestItem DLO field **Modifier** maps to the CareRequestItem DMO Object **ModifiedServiceCodeModifier** field.
* The CareRequestItem DLO field **ModifierCodeSetId** maps to the CareRequestItem DMO Object **ModifierCodeSetId** field.
* The CareRequestItem DLO field **ModifierCodeSetObject** maps to the CareRequestItem DMO Object **ModifierCodeSetObject** field.
* The CareRequestItem DLO field **ModifierDescription** maps to the CareRequestItem DMO Object **ModifiedServiceCodeModifierDesc** field.
* The CareRequestItem DLO field **Name** maps to the CareRequestItem DMO Object **NameInterfaceField** field.
* The CareRequestItem DLO field **Priority** maps to the CareRequestItem DMO Object **Priority** field.
* The CareRequestItem DLO field **ProcedureCodeId** maps to the CareRequestItem DMO Object **ProcedureCodeId** field.
* The CareRequestItem DLO field **ProcedureCodeSetId** maps to the CareRequestItem DMO Object **ProcedureCodeSetId** field.
* The CareRequestItem DLO field **Quantity** maps to the CareRequestItem DMO Object **MedicationRequestedQuantityNumber** field.
* The CareRequestItem DLO field **QuantityType** maps to the CareRequestItem DMO Object **CareRequestQuantityTypeId** field.
* The CareRequestItem DLO field **ReasonCodeId** maps to the CareRequestItem DMO Object **ReasonCodeId** field.
* The CareRequestItem DLO field **ReasonCodeObject** maps to the CareRequestItem DMO Object **ReasonCodeObject** field.
* The CareRequestItem DLO field **RequestType** maps to the CareRequestItem DMO Object **Type** field.
* The CareRequestItem DLO field **RequestedLengthOfStay** maps to the CareRequestItem DMO Object **RequestedLengthOfStayDayQuantity** field.
* The CareRequestItem DLO field **RequestedLevelOfCare** maps to the CareRequestItem DMO Object **RequestedLevelOfCare** field.
* The CareRequestItem DLO field **ServiceCategory** maps to the CareRequestItem DMO Object **ServiceCategoryText** field.
* The CareRequestItem DLO field **ServiceCategoryCode** maps to the CareRequestItem DMO Object **ServiceCategoryCodeText** field.
* The CareRequestItem DLO field **ServicingFacilityIDObject** maps to the CareRequestItem DMO Object **ServicingFacilityObject** field.
* The CareRequestItem DLO field **ServicingFacilityId** maps to the CareRequestItem DMO Object **ServicingFacilityId** field.
* The CareRequestItem DLO field **ServicingProviderId** maps to the CareRequestItem DMO Object **ServicingProviderId** field.
* The CareRequestItem DLO field **SourceSystem** maps to the CareRequestItem DMO Object **SourceSystemText** field.
* The CareRequestItem DLO field **SourceSystemIdentifier** maps to the CareRequestItem DMO Object **SourceSystemIdentifierText** field.
* The CareRequestItem DLO field **Status** maps to the CareRequestItem DMO Object **RequestStatus** field.
* The CareRequestItem DLO field **StatusReason** maps to the CareRequestItem DMO Object **RequestStatusReason** field.
* The CareRequestItem DLO field **TransportLocationId** maps to the CareRequestItem DMO Object **TransportLocationId** field.

## Mappings to the ClaimItemParticipant DMO Object
The CareRequestItem DLO is mapped to the [ClaimItemParticipant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-claimitemparticipantdmo-dmo.md).


![Mapping diagram for CareRequestItem DLO to ClaimItemParticipant DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequestItem_to_ClaimItemParticipantDmo_def_v3.svg '{"class": "image-lg"}')
* The CareRequestItem DLO field **DataSource** maps to the ClaimItemParticipant DMO Object **DataSourceId** field.
* The CareRequestItem DLO field **DataSourceObject** maps to the ClaimItemParticipant DMO Object **DataSourceObjectId** field.
* The CareRequestItem DLO field **Id** maps to the ClaimItemParticipant DMO Object **ClaimItemId** field.
* The CareRequestItem DLO field **Id** maps to the ClaimItemParticipant DMO Object **Id** field.
* The CareRequestItem DLO field **ServicingProviderId** maps to the ClaimItemParticipant DMO Object **ClaimParticipantId** field.
* The CareRequestItem DLO field **CreatedDate** maps to the ClaimItemParticipant DMO Object **CreatedDate** field.

## Mappings to the ClaimParticipant DMO Object
The CareRequestItem DLO is mapped to the [ClaimParticipant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-claimparticipantdmo-dmo.md).


![Mapping diagram for CareRequestItem DLO to ClaimParticipant DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequestItem_to_ClaimParticipantDmo_def_v3.svg '{"class": "image-lg"}')
* The CareRequestItem DLO field **CareRequestId** maps to the ClaimParticipant DMO Object **ClaimId** field.
* The CareRequestItem DLO field **DataSource** maps to the ClaimParticipant DMO Object **DataSourceId** field.
* The CareRequestItem DLO field **DataSourceObject** maps to the ClaimParticipant DMO Object **DataSourceObjectId** field.
* The CareRequestItem DLO field **ServicingProviderId** maps to the ClaimParticipant DMO Object **Id** field.
* The CareRequestItem DLO field **ServicingProviderId** maps to the ClaimParticipant DMO Object **ParticipantId** field.
* The CareRequestItem DLO field **ServicingProviderObjectType** maps to the ClaimParticipant DMO Object **ParticipantObject** field.
* The CareRequestItem DLO field **CreatedDate** maps to the ClaimParticipant DMO Object **CreatedDate** field.

## Mappings to the ClaimItem DMO Object
The CareRequestItem DLO is mapped to the [ClaimItem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-claimitemdmo-dmo.md).


![Mapping diagram for CareRequestItem DLO to ClaimItem DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequestItem_to_ClaimItemDmo_def_v3.svg '{"class": "image-lg"}')
* The CareRequestItem DLO field **CareRequestId** maps to the ClaimItem DMO Object **ClaimId** field.
* The CareRequestItem DLO field **DataSource** maps to the ClaimItem DMO Object **DataSourceId** field.
* The CareRequestItem DLO field **DataSourceObject** maps to the ClaimItem DMO Object **DataSourceObjectId** field.
* The CareRequestItem DLO field **HealthCareProcedureObject** maps to the ClaimItem DMO Object **ItemCodeObject** field.
* The CareRequestItem DLO field **Id** maps to the ClaimItem DMO Object **Id** field.
* The CareRequestItem DLO field **Name** maps to the ClaimItem DMO Object **NameInterfaceField** field.
* The CareRequestItem DLO field **ProcedureCodeSetId** maps to the ClaimItem DMO Object **ItemCodeId** field.
* The CareRequestItem DLO field **Quantity** maps to the ClaimItem DMO Object **Quantity** field.
* The CareRequestItem DLO field **QuantityType** maps to the ClaimItem DMO Object **QuantityUnitOfMeasureId** field.
* The CareRequestItem DLO field **RequestType** maps to the ClaimItem DMO Object **ItemCategory** field.
* The CareRequestItem DLO field **RequestedServiceEndDate** maps to the ClaimItem DMO Object **ServicedEndDateTime** field.
* The CareRequestItem DLO field **RequestedServiceStartDate** maps to the ClaimItem DMO Object **ServicedStartDateTime** field.
* The CareRequestItem DLO field **ServicingFacilityId** maps to the ClaimItem DMO Object **ServicingFacilityId** field.
