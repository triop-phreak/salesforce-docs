---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d633e144b278ec0f4093b3d8f580a36079dbd3f4a1628ca5ce82329bfd132da4
title: VideoCallTranscript DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-videocalltranscript_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-videocalltranscript_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe6ebe93758e078761897712a0ccbda112bc5d9504ac8e881a8dfc13d043a2e6
products:
  - Data 360
---
# VideoCallTranscript DLO Mappings

The VideoCallTranscript object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for VideoCallTranscript](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/VideoCallTranscript_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EngagementAnalysisText DMO Object
The VideoCallTranscript DLO is mapped to the [EngagementAnalysisText DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-engagementanalysistextdmo-dmo.md).


![Mapping diagram for VideoCallTranscript DLO to EngagementAnalysisText DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/VideoCallTranscript_to_EngagementAnalysisTextDmo_def_v3.svg '{"class": "image-lg"}')
* The VideoCallTranscript DLO field **Id** maps to the EngagementAnalysisText DMO Object **Id** field.
* The VideoCallTranscript DLO field **VideoCallId** maps to the EngagementAnalysisText DMO Object **EngagementAnalysisTextSessionId** field.
* The VideoCallTranscript DLO field **TranscriptContent** maps to the EngagementAnalysisText DMO Object **EngagementAnalysisPayloadText** field.
* The VideoCallTranscript DLO field **TranscriptStartTimestamp** maps to the EngagementAnalysisText DMO Object **EngagementAnalysisTextStartDateTime** field.
* The VideoCallTranscript DLO field **TranscriptEndTimestamp** maps to the EngagementAnalysisText DMO Object **EngagementAnalysisTextEndDateTime** field.
* The VideoCallTranscript DLO field **CreatedDate** maps to the EngagementAnalysisText DMO Object **CreatedDate** field.
* The VideoCallTranscript DLO field **LastModifiedDate** maps to the EngagementAnalysisText DMO Object **LastModifiedDate** field.
* The VideoCallTranscript DLO field **ChannelSourceType** maps to the EngagementAnalysisText DMO Object **EngagementChannelSourceType** field.
* The VideoCallTranscript DLO field **SkipCSIInsightProcessing** maps to the EngagementAnalysisText DMO Object **ShouldSkipInsightProcessing** field.
* The VideoCallTranscript DLO field **DataSourceApplicationName** maps to the EngagementAnalysisText DMO Object **DataSourceApplicationName** field.
* The VideoCallTranscript DLO field **DataSource** maps to the EngagementAnalysisText DMO Object **DataSourceId** field.
* The VideoCallTranscript DLO field **DataSourceObject** maps to the EngagementAnalysisText DMO Object **DataSourceObjectId** field.
