---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bda299a63fc339d055b1ae9a7372fb7f56cee5c8e5b40c06302d9e65ec83b9f3
title: ConvAnalysisTopicEntry DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-convanalysistopicentry_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-convanalysistopicentry_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 143409fd9d95c4cfde6b244f0ac35b218d66289ec4a599c98adb4df5d14b9fa2
products:
  - Data 360
---
# ConvAnalysisTopicEntry DLO Mappings

The ConvAnalysisTopicEntry object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ConvAnalysisTopicEntry](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ConvAnalysisTopicEntry_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EngagementAnalysisText DMO Object
The ConvAnalysisTopicEntry DLO is mapped to the [EngagementAnalysisText DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-engagementanalysistextdmo-dmo.md).


![Mapping diagram for ConvAnalysisTopicEntry DLO to EngagementAnalysisText DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ConvAnalysisTopicEntry_to_EngagementAnalysisTextDmo_def_v3.svg '{"class": "image-lg"}')
* The ConvAnalysisTopicEntry DLO field **CallId** maps to the EngagementAnalysisText DMO Object **RelatedEngagementId** field.
* The ConvAnalysisTopicEntry DLO field **ConvAnalysisTopicId** maps to the EngagementAnalysisText DMO Object **DedupEngmtAnlssTextInsightId** field.
* The ConvAnalysisTopicEntry DLO field **CreatedDate** maps to the EngagementAnalysisText DMO Object **CreatedDate** field.
* The ConvAnalysisTopicEntry DLO field **DataSourceApplicationName** maps to the EngagementAnalysisText DMO Object **DataSourceApplicationName** field.
* The ConvAnalysisTopicEntry DLO field **DataSource** maps to the EngagementAnalysisText DMO Object **DataSourceId** field.
* The ConvAnalysisTopicEntry DLO field **DataSourceObject** maps to the EngagementAnalysisText DMO Object **DataSourceObjectId** field.
* The ConvAnalysisTopicEntry DLO field **Id** maps to the EngagementAnalysisText DMO Object **Id** field.
* The ConvAnalysisTopicEntry DLO field **LastModifiedDate** maps to the EngagementAnalysisText DMO Object **LastModifiedDate** field.
* The ConvAnalysisTopicEntry DLO field **RelatedEngagementObject** maps to the EngagementAnalysisText DMO Object **RelatedEngagementObject** field.
* The ConvAnalysisTopicEntry DLO field **Summary** maps to the EngagementAnalysisText DMO Object **EngagementAnalysisPayloadText** field.
