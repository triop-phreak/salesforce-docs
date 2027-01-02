---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdbe919efc4b22e09f48ccd4a0c00d84f46697f935e3f2ade6bf57e9262aee88
title: CareRequestExtension DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-carerequestextension_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-carerequestextension_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56cb7b36f87cfb932fb5e41963a2c65fe145c2baf9ee3141b6aa88f056494c5c
products:
  - Data 360
---
# CareRequestExtension DLO Mappings

The CareRequestExtension object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CareRequestExtension](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequestExtension_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CareRequest DMO Object
The CareRequestExtension DLO is mapped to the [CareRequest DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-carerequestdmo-dmo.md).


![Mapping diagram for CareRequestExtension DLO to CareRequest DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequestExtension_to_CareRequestDmo_def_v3.svg '{"class": "image-lg"}')
* The CareRequestExtension DLO field **AmbulanceTransportReason** maps to the CareRequest DMO Object **AmbulanceTransportReason** field.
* The CareRequestExtension DLO field **AmbulanceTransportType** maps to the CareRequest DMO Object **AmbulanceTransportType** field.
* The CareRequestExtension DLO field **AppealEffectuationDateTime** maps to the CareRequest DMO Object **AppealEffectuationDateTime** field.
* The CareRequestExtension DLO field **AuthorizationRefIdentifier** maps to the CareRequest DMO Object **AuthorizationReferenceIdentifier** field.
* The CareRequestExtension DLO field **CareRequestCaseId** maps to the CareRequest DMO Object **CareRequestCaseId** field.
* The CareRequestExtension DLO field **CareRequestId** maps to the CareRequest DMO Object **Id** field.
* The CareRequestExtension DLO field **DataSource** maps to the CareRequest DMO Object **DataSourceId** field.
* The CareRequestExtension DLO field **DataSourceObject** maps to the CareRequest DMO Object **DataSourceObjectId** field.
* The CareRequestExtension DLO field **DocumentAttachmentStatus** maps to the CareRequest DMO Object **DocAttachmentStatus** field.
* The CareRequestExtension DLO field **IndependentReviewDetermination** maps to the CareRequest DMO Object **IndependentReviewDeterminationText** field.
* The CareRequestExtension DLO field **IndependentReviewDeterminationDate** maps to the CareRequest DMO Object **IndependentReviewDeterminationDate** field.
* The CareRequestExtension DLO field **IndependentReviewSubmissionDate** maps to the CareRequest DMO Object **IndependentReviewSubmissionDateTime** field.
* The CareRequestExtension DLO field **Name** maps to the CareRequest DMO Object **NameInterfaceField** field.
* The CareRequestExtension DLO field **NursingHomeResidentialStatus** maps to the CareRequest DMO Object **NursingHomeResidentialStatus** field.
* The CareRequestExtension DLO field **PriorDischargeStatus** maps to the CareRequest DMO Object **PriorDischargeStatus** field.
* The CareRequestExtension DLO field **ReferenceCaseType** maps to the CareRequest DMO Object **ReferenceCaseRelationType** field.
* The CareRequestExtension DLO field **ReopenDecisionDateTime** maps to the CareRequest DMO Object **ReopenDecisionDateTimeTime** field.
* The CareRequestExtension DLO field **ReopenRequestOutcome** maps to the CareRequest DMO Object **ReopenRequestOutcomeId** field.
* The CareRequestExtension DLO field **ReopenRequestType** maps to the CareRequest DMO Object **ReopenRequestType** field.
* The CareRequestExtension DLO field **ReopenedById** maps to the CareRequest DMO Object **ReopenedById** field.
* The CareRequestExtension DLO field **RequestExtensionReason** maps to the CareRequest DMO Object **RequestExtensionReasonText** field.
* The CareRequestExtension DLO field **RequestExtnDecisionDateTime** maps to the CareRequest DMO Object **ExtensionRequestReceivedDateTime** field.
* The CareRequestExtension DLO field **RequestOutcome** maps to the CareRequest DMO Object **RequestOutcomeType** field.
* The CareRequestExtension DLO field **RequestOutcomeDesc** maps to the CareRequest DMO Object **RequestOutcomeDescText** field.
* The CareRequestExtension DLO field **RequestType** maps to the CareRequest DMO Object **RequestType** field.
* The CareRequestExtension DLO field **ResolutionDescription** maps to the CareRequest DMO Object **ResolutionDescriptionText** field.
* The CareRequestExtension DLO field **ServiceLevel** maps to the CareRequest DMO Object **ServiceLevelType** field.
* The CareRequestExtension DLO field **ServiceType** maps to the CareRequest DMO Object **ServiceTypeText** field.
* The CareRequestExtension DLO field **ServicingFacilityId** maps to the CareRequest DMO Object **ServicingFacilityId** field.
* The CareRequestExtension DLO field **SubscriberId** maps to the CareRequest DMO Object **HealthPlanSubscriberId** field.
* The CareRequestExtension DLO field **SubscriberMemberIdentifier** maps to the CareRequest DMO Object **SubscriberMemberIdentifierText** field.
* The CareRequestExtension DLO field **UnitofMeasureId** maps to the CareRequest DMO Object **UnitofMeasureId** field.
* The CareRequestExtension DLO field **CreatedDate** maps to the CareRequest DMO Object **CreatedDate** field.

## Mappings to the Claim DMO Object
The CareRequestExtension DLO is mapped to the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-claimdmo-dmo.md).


![Mapping diagram for CareRequestExtension DLO to Claim DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequestExtension_to_ClaimDmo_def_v3.svg '{"class": "image-lg"}')
* The CareRequestExtension DLO field **CareRequestId** maps to the Claim DMO Object **Id** field.
* The CareRequestExtension DLO field **CreatedDate** maps to the Claim DMO Object **CreatedDate** field.
* The CareRequestExtension DLO field **DataSource** maps to the Claim DMO Object **DataSourceId** field.
* The CareRequestExtension DLO field **DataSourceObject** maps to the Claim DMO Object **DataSourceObjectId** field.
* The CareRequestExtension DLO field **RequestOutcome** maps to the Claim DMO Object **OutcomeType** field.
* The CareRequestExtension DLO field **RequestType** maps to the Claim DMO Object **TypeId** field.
* The CareRequestExtension DLO field **RequestingProviderId** maps to the Claim DMO Object **AuthoredById** field.
* The CareRequestExtension DLO field **ServicingProviderId** maps to the Claim DMO Object **ResponsiblePartyId** field.

## Mappings to the ClaimParticipant DMO Object
The CareRequestExtension DLO is mapped to the [ClaimParticipant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-claimparticipantdmo-dmo.md).


![Mapping diagram for CareRequestExtension DLO to ClaimParticipant DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequestExtension_to_ClaimParticipantDmo_def_v3.svg '{"class": "image-lg"}')
* The CareRequestExtension DLO field **CareRequestId** maps to the ClaimParticipant DMO Object **ClaimId** field.
* The CareRequestExtension DLO field **DataSource** maps to the ClaimParticipant DMO Object **DataSourceId** field.
* The CareRequestExtension DLO field **DataSourceObject** maps to the ClaimParticipant DMO Object **DataSourceObjectId** field.
* The CareRequestExtension DLO field **ServicingProviderId** maps to the ClaimParticipant DMO Object **Id** field.
* The CareRequestExtension DLO field **ServicingProviderId** maps to the ClaimParticipant DMO Object **ParticipantId** field.
* The CareRequestExtension DLO field **ServicingProviderObjectType** maps to the ClaimParticipant DMO Object **ParticipantObject** field.
* The CareRequestExtension DLO field **CreatedDate** maps to the ClaimParticipant DMO Object **CreatedDate** field.
