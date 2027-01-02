---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aed2d98e479860add4880b250574e71219c6e6abfa64fbf457207a248dbeb55
title: ChangeRequest DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-changerequest_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-changerequest_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 690d48b46aad50a390f16328a250226725dca7ec8f9af082881c47c34c139c4e
products:
  - Data 360
---
# ChangeRequest DLO Mappings

The ChangeRequest object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ChangeRequest](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ChangeRequest_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ChangeRequest DMO Object
The ChangeRequest DLO is mapped to the [ChangeRequest DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-changerequestdmo-dmo.md).


![Mapping diagram for ChangeRequest DLO to ChangeRequest DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ChangeRequest_to_ChangeRequestDmo_def_v3.svg '{"class": "image-lg"}')
* The ChangeRequest DLO field **AssignedGroupId** maps to the ChangeRequest DMO Object **AssignedGroupId** field.
* The ChangeRequest DLO field **AssignedUserId** maps to the ChangeRequest DMO Object **AssignedUserId** field.
* The ChangeRequest DLO field **BusinessHoursId** maps to the ChangeRequest DMO Object **OperatingHoursId** field.
* The ChangeRequest DLO field **BusinessJustification** maps to the ChangeRequest DMO Object **BusinessJustificationText** field.
* The ChangeRequest DLO field **BusinessReason** maps to the ChangeRequest DMO Object **ChangeRequestBusinessReason** field.
* The ChangeRequest DLO field **CalculatedRiskScore** maps to the ChangeRequest DMO Object **CalculatedRiskScoreNumber** field.
* The ChangeRequest DLO field **Category** maps to the ChangeRequest DMO Object **ChangeRequestCategory** field.
* The ChangeRequest DLO field **ChangeRequestNumber** maps to the ChangeRequest DMO Object **ChangeRequestNumber** field.
* The ChangeRequest DLO field **ClosedStatusCode** maps to the ChangeRequest DMO Object **ChangeRequestClosedStatus** field.
* The ChangeRequest DLO field **ClosedStatusComments** maps to the ChangeRequest DMO Object **ClosedStatusCommentText** field.
* The ChangeRequest DLO field **CompletionDate** maps to the ChangeRequest DMO Object **ClosedDateTime** field.
* The ChangeRequest DLO field **CreatedById** maps to the ChangeRequest DMO Object **CreatedById** field.
* The ChangeRequest DLO field **CreatedDate** maps to the ChangeRequest DMO Object **CreatedDate** field.
* The ChangeRequest DLO field **DataSource** maps to the ChangeRequest DMO Object **DataSourceId** field.
* The ChangeRequest DLO field **DataSourceObject** maps to the ChangeRequest DMO Object **DataSourceObjectId** field.
* The ChangeRequest DLO field **Description** maps to the ChangeRequest DMO Object **Description** field.
* The ChangeRequest DLO field **EntitlementId** maps to the ChangeRequest DMO Object **ServiceEntitlementId** field.
* The ChangeRequest DLO field **EstimatedEndTime** maps to the ChangeRequest DMO Object **EstimatedEndTime** field.
* The ChangeRequest DLO field **EstimatedStartTime** maps to the ChangeRequest DMO Object **EstimatedStartTime** field.
* The ChangeRequest DLO field **FinalReviewDateTime** maps to the ChangeRequest DMO Object **FinalReviewDateTime** field.
* The ChangeRequest DLO field **FinalReviewNotes** maps to the ChangeRequest DMO Object **FinalReviewNotesText** field.
* The ChangeRequest DLO field **Id** maps to the ChangeRequest DMO Object **Id** field.
* The ChangeRequest DLO field **Impact** maps to the ChangeRequest DMO Object **ChangeRequestImpact** field.
* The ChangeRequest DLO field **ImplementationPlan** maps to the ChangeRequest DMO Object **ImplementationPlanDescription** field.
* The ChangeRequest DLO field **LastModifiedById** maps to the ChangeRequest DMO Object **LastModifiedById** field.
* The ChangeRequest DLO field **LastModifiedDate** maps to the ChangeRequest DMO Object **LastModifiedDate** field.
* The ChangeRequest DLO field **MilestoneStatus** maps to the ChangeRequest DMO Object **MilestoneStatusText** field.
* The ChangeRequest DLO field **OwnerId** maps to the ChangeRequest DMO Object **OwnerId** field.
* The ChangeRequest DLO field **OwnerObject** maps to the ChangeRequest DMO Object **OwnerObject** field.
* The ChangeRequest DLO field **Priority** maps to the ChangeRequest DMO Object **ChangeRequestPriority** field.
* The ChangeRequest DLO field **RemediationPlan** maps to the ChangeRequest DMO Object **RemediationPlanText** field.
* The ChangeRequest DLO field **RequestedById** maps to the ChangeRequest DMO Object **ReportedById** field.
* The ChangeRequest DLO field **ReviewerId** maps to the ChangeRequest DMO Object **ReviewerId** field.
* The ChangeRequest DLO field **RiskImpactAnalysis** maps to the ChangeRequest DMO Object **RiskImpactAnalysisText** field.
* The ChangeRequest DLO field **RiskLevel** maps to the ChangeRequest DMO Object **ChangeRequestRiskLevel** field.
* The ChangeRequest DLO field **SlaExitDate** maps to the ChangeRequest DMO Object **EntitlementProcessEndDateTime** field.
* The ChangeRequest DLO field **SlaStartDate** maps to the ChangeRequest DMO Object **EntitlementProcessStartDateTime** field.
* The ChangeRequest DLO field **Status** maps to the ChangeRequest DMO Object **ChangeRequestStatus** field.
* The ChangeRequest DLO field **StatusCode** maps to the ChangeRequest DMO Object **ChangeRequestStatusCategory** field.
* The ChangeRequest DLO field **StopStartDate** maps to the ChangeRequest DMO Object **PauseStartDateTime** field.
* The ChangeRequest DLO field **SubCategory** maps to the ChangeRequest DMO Object **ChangeRequestSubCategory** field.
* The ChangeRequest DLO field **Subject** maps to the ChangeRequest DMO Object **SubjectText** field.
* The ChangeRequest DLO field **SystemModstamp** maps to the ChangeRequest DMO Object **SystemModstamp** field.
* The ChangeRequest DLO field **TestPlan** maps to the ChangeRequest DMO Object **TestPlanDescription** field.
* The ChangeRequest DLO field **Type** maps to the ChangeRequest DMO Object **ChangeRequestType** field.
* The ChangeRequest DLO field **Urgency** maps to the ChangeRequest DMO Object **ChangeRequestUrgency** field.
