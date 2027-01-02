---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5db04eba2c831b8a96ca6e16ab6fd5e7a42b7fdaf63b28b904c6abc3cf6f727
title: ConvAnalysisTopic DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-convanalysistopic_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-convanalysistopic_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e9db56823533a070e1a34f4525ca90c4eabe9cc6cfdcf7f29c6dbde769758a2
products:
  - Data 360
---
# ConvAnalysisTopic DLO Mappings

The ConvAnalysisTopic object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ConvAnalysisTopic](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ConvAnalysisTopic_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EngagementInsightCategory DMO Object
The ConvAnalysisTopic DLO is mapped to the EngagementInsightCategory DMO.


![Mapping diagram for ConvAnalysisTopic DLO to EngagementInsightCategory DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ConvAnalysisTopic_to_EngagementInsightCategoryDmo_def_v3.svg '{"class": "image-lg"}')
* The ConvAnalysisTopic DLO field **Category** maps to the EngagementInsightCategory DMO Object **CategoryName** field.
* The ConvAnalysisTopic DLO field **ConvAnalysisSummaryId** maps to the EngagementInsightCategory DMO Object **BatchId** field.
* The ConvAnalysisTopic DLO field **ConvAnalysisSummaryId** maps to the EngagementInsightCategory DMO Object **EngagementAnalysisSummaryId** field.
* The ConvAnalysisTopic DLO field **CreatedDate** maps to the EngagementInsightCategory DMO Object **CreatedDate** field.
* The ConvAnalysisTopic DLO field **DataSourceApplicationName** maps to the EngagementInsightCategory DMO Object **DataSourceApplicationName** field.
* The ConvAnalysisTopic DLO field **DataSource** maps to the EngagementInsightCategory DMO Object **DataSourceId** field.
* The ConvAnalysisTopic DLO field **DataSourceObject** maps to the EngagementInsightCategory DMO Object **DataSourceObjectId** field.
* The ConvAnalysisTopic DLO field **EngagementInsightCategoryId** maps to the EngagementInsightCategory DMO Object **Id** field.
* The ConvAnalysisTopic DLO field **Keyword** maps to the EngagementInsightCategory DMO Object **KeywordName** field.
* The ConvAnalysisTopic DLO field **LastModifiedDate** maps to the EngagementInsightCategory DMO Object **LastModifiedDate** field.
* The ConvAnalysisTopic DLO field **TotalCallsForCategoryKeyword** maps to the EngagementInsightCategory DMO Object **TotalEngagementCount** field.
* The ConvAnalysisTopic DLO field **TotalMentionsForCategoryKeyword** maps to the EngagementInsightCategory DMO Object **TotalMentionCount** field.

## Mappings to the DedupEngmtAnlssTextInsight DMO Object
The ConvAnalysisTopic DLO is mapped to the [DedupEngmtAnlssTextInsight DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-dedupengmtanlsstextinsightdmo-dmo.md).


![Mapping diagram for ConvAnalysisTopic DLO to DedupEngmtAnlssTextInsight DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ConvAnalysisTopic_to_DedupEngmtAnlssTextInsightDmo_def_v3.svg '{"class": "image-lg"}')
* The ConvAnalysisTopic DLO field **CallPercentage** maps to the DedupEngmtAnlssTextInsight DMO Object **EngagementPercentage** field.
* The ConvAnalysisTopic DLO field **ConvAnalysisSummaryId** maps to the DedupEngmtAnlssTextInsight DMO Object **BatchId** field.
* The ConvAnalysisTopic DLO field **ConvAnalysisSummaryId** maps to the DedupEngmtAnlssTextInsight DMO Object **EngagementAnalysisSummaryId** field.
* The ConvAnalysisTopic DLO field **CreatedDate** maps to the DedupEngmtAnlssTextInsight DMO Object **CreatedDate** field.
* The ConvAnalysisTopic DLO field **DataSourceApplicationName** maps to the DedupEngmtAnlssTextInsight DMO Object **DataSourceApplicationName** field.
* The ConvAnalysisTopic DLO field **DataSource** maps to the DedupEngmtAnlssTextInsight DMO Object **DataSourceId** field.
* The ConvAnalysisTopic DLO field **DataSourceObject** maps to the DedupEngmtAnlssTextInsight DMO Object **DataSourceObjectId** field.
* The ConvAnalysisTopic DLO field **EngagementInsightCategoryId** maps to the DedupEngmtAnlssTextInsight DMO Object **EngagementInsightCategoryId** field.
* The ConvAnalysisTopic DLO field **Id** maps to the DedupEngmtAnlssTextInsight DMO Object **Id** field.
* The ConvAnalysisTopic DLO field **LastModifiedDate** maps to the DedupEngmtAnlssTextInsight DMO Object **LastModifiedDate** field.
* The ConvAnalysisTopic DLO field **MentionCount** maps to the DedupEngmtAnlssTextInsight DMO Object **MentionCount** field.
* The ConvAnalysisTopic DLO field **Summary** maps to the DedupEngmtAnlssTextInsight DMO Object **SummaryText** field.
* The ConvAnalysisTopic DLO field **Title** maps to the DedupEngmtAnlssTextInsight DMO Object **RepresentativeInsightText** field.
* The ConvAnalysisTopic DLO field **TopicSentiment** maps to the DedupEngmtAnlssTextInsight DMO Object **TopicSentimentText** field.
* The ConvAnalysisTopic DLO field **TotalCalls** maps to the DedupEngmtAnlssTextInsight DMO Object **TotalEngagementCount** field.
