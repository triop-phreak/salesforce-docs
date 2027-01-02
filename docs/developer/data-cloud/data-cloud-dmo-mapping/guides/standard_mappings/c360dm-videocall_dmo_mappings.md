---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1b4edbadb0f9f3dafea405346c63b0958b0aa7638480107978b4cb128f7faa4
title: VideoCall DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-videocall_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-videocall_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba3a9d917ca4c4adaad6ccf344aef98cff95e94eb397e34a8aca619f9f869413
products:
  - Data 360
---
# VideoCall DLO Mappings

The VideoCall object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for VideoCall](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/VideoCall_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Activity DMO Object
The VideoCall DLO is mapped to the [Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-activitydmo-dmo.md).


![Mapping diagram for VideoCall DLO to Activity DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/VideoCall_to_ActivityDmo_def_v3.svg '{"class": "image-lg"}')
* The VideoCall DLO field **CreatedById** maps to the Activity DMO Object **CreatedById** field.
* The VideoCall DLO field **CreatedDate** maps to the Activity DMO Object **CreatedDate** field.
* The VideoCall DLO field **ActivityType** maps to the Activity DMO Object **ActivityType** field.
* The VideoCall DLO field **Id** maps to the Activity DMO Object **Id** field.
* The VideoCall DLO field **StartDateTime** maps to the Activity DMO Object **ActivityDateTime** field.
* The VideoCall DLO field **DataSourceObject** maps to the Activity DMO Object **DataSourceObjectId** field.
* The VideoCall DLO field **DataSource** maps to the Activity DMO Object **DataSourceId** field.
* The VideoCall DLO field **Description** maps to the Activity DMO Object **SubjectText** field.

## Mappings to the VideoCall DMO Object
The VideoCall DLO is mapped to the [VideoCall DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-videocalldmo-dmo.md).


![Mapping diagram for VideoCall DLO to VideoCall DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/VideoCall_to_VideoCallDmo_def_v3.svg '{"class": "image-lg"}')
* The VideoCall DLO field **CreatedById** maps to the VideoCall DMO Object **CreatedById** field.
* The VideoCall DLO field **CreatedDate** maps to the VideoCall DMO Object **CreatedDate** field.
* The VideoCall DLO field **Description** maps to the VideoCall DMO Object **Description** field.
* The VideoCall DLO field **DataSource** maps to the VideoCall DMO Object **DataSourceId** field.
* The VideoCall DLO field **DataSourceObject** maps to the VideoCall DMO Object **DataSourceObjectId** field.
* The VideoCall DLO field **DurationInSeconds** maps to the VideoCall DMO Object **DurationInSecondsQuantity** field.
* The VideoCall DLO field **EndDateTime** maps to the VideoCall DMO Object **EndDateTime** field.
* The VideoCall DLO field **ExternalId** maps to the VideoCall DMO Object **ExternalRecordId** field.
* The VideoCall DLO field **Id** maps to the VideoCall DMO Object **Id** field.
* The VideoCall DLO field **IntelligenceScore** maps to the VideoCall DMO Object **IntelligenceScoreNumber** field.
* The VideoCall DLO field **IsCallCoachingIncludedBoolean** maps to the VideoCall DMO Object **IsCallCoachingIncluded** field.
* The VideoCall DLO field **IsDiarizationOptInBoolean** maps to the VideoCall DMO Object **IsDiarizationOptIn** field.
* The VideoCall DLO field **IsRecordedBoolean** maps to the VideoCall DMO Object **IsRecorded** field.
* The VideoCall DLO field **LastModifiedById** maps to the VideoCall DMO Object **LastModifiedById** field.
* The VideoCall DLO field **LastModifiedDate** maps to the VideoCall DMO Object **LastModifiedDate** field.
* The VideoCall DLO field **MeetingType** maps to the VideoCall DMO Object **VideoCallType** field.
* The VideoCall DLO field **Name** maps to the VideoCall DMO Object **NameInterfaceField** field.
* The VideoCall DLO field **OwnerId** maps to the VideoCall DMO Object **OwnerId** field.
* The VideoCall DLO field **RelatedRecordId** maps to the VideoCall DMO Object **RelatedToId** field.
* The VideoCall DLO field **RelatedToObject** maps to the VideoCall DMO Object **RelatedToObject** field.
* The VideoCall DLO field **StartDateTime** maps to the VideoCall DMO Object **StartDateTime** field.
* The VideoCall DLO field **SystemModstamp** maps to the VideoCall DMO Object **SystemModstamp** field.
* The VideoCall DLO field **TranscribedLanguage** maps to the VideoCall DMO Object **TranscribedLanguage** field.
* The VideoCall DLO field **VendorMeetingKey** maps to the VideoCall DMO Object **VendorMeetingKey** field.
* The VideoCall DLO field **VendorMeetingUuid** maps to the VideoCall DMO Object **VendorMeetingId** field.
* The VideoCall DLO field **VendorName** maps to the VideoCall DMO Object **VendorName** field.

## Mappings to the EngagementAnalysisTextSession DMO Object
The VideoCall DLO is mapped to the [EngagementAnalysisTextSession DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-engagementanalysistextsessiondmo-dmo.md).


![Mapping diagram for VideoCall DLO to EngagementAnalysisTextSession DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/VideoCall_to_EngagementAnalysisTextSessionDmo_def_v3.svg '{"class": "image-lg"}')
* The VideoCall DLO field **CreatedDate** maps to the EngagementAnalysisTextSession DMO Object **SessionEndDateTime** field.
* The VideoCall DLO field **DataSource** maps to the EngagementAnalysisTextSession DMO Object **DataSourceId** field.
* The VideoCall DLO field **DataSourceObject** maps to the EngagementAnalysisTextSession DMO Object **DataSourceObjectId** field.
* The VideoCall DLO field **Id** maps to the EngagementAnalysisTextSession DMO Object **Id** field.
* The VideoCall DLO field **StartDateTime** maps to the EngagementAnalysisTextSession DMO Object **SessionStartDateTime** field.

## Mappings to the Conversation DMO Object
The VideoCall DLO is mapped to the [Conversation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-conversationdmo-dmo.md).


![Mapping diagram for VideoCall DLO to Conversation DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/VideoCall_to_ConversationDmo_def_v2.svg '{"class": "image-lg"}')
* The VideoCall DLO field **ConsentedUserId** maps to the Conversation DMO Object **ConvInitiatorUserId** field.
* The VideoCall DLO field **CreatedDate** maps to the Conversation DMO Object **CreatedDate** field.
* The VideoCall DLO field **DataSource** maps to the Conversation DMO Object **DataSourceId** field.
* The VideoCall DLO field **DataSourceObject** maps to the Conversation DMO Object **DataSourceObjectId** field.
* The VideoCall DLO field **EndDateTime** maps to the Conversation DMO Object **EndDateTime** field.
* The VideoCall DLO field **ExternalId** maps to the Conversation DMO Object **ExternalRecordId** field.
* The VideoCall DLO field **Id** maps to the Conversation DMO Object **Id** field.
* The VideoCall DLO field **LastModifiedDate** maps to the Conversation DMO Object **LastModifiedDate** field.
* The VideoCall DLO field **Name** maps to the Conversation DMO Object **NameInterfaceField** field.
* The VideoCall DLO field **StartDateTime** maps to the Conversation DMO Object **StartDateTime** field.
