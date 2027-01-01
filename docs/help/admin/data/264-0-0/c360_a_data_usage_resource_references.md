---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15aa78f3cee96547e68b56fa19e5653cbf946a459de11db0148dbec5a0f2d016
title: Data 360 Reportable Resource References
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_usage_resource_references.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_resource_references.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ad5dce12d1ecabf97180f31524e652b13653704120a5cdf3220ba31fe559e27
description: Resource references are standard usage tags that let you view your credit consumption by the feature that generated the usage. You can build custom Data 360 reports on resource types to view, filter, and sort your usage by its source.
products:
  - Data 360
release: "264"
---
# Data 360 Reportable Resource References

Resource references are standard usage tags that let you view your credit consumption by the feature that generated the usage. You can build custom Data 360 reports on resource types to view, filter, and sort your usage by its source.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Resource references rolled out incrementally between July 2025 and September 2025. Data isn’t available for a specific resource type prior to its rollout.

Because resource references are organized by feature, usage that is counted against different usage types is sometimes bundled together. For example, batch connectors and streaming connectors consume credits in different usage types, but are both reported by the same resource reference.

After creating a report on a Resource Type, sort by the Resource ID or API Name field to see what within the feature generated usage. For example, if you create a report on the DataStreamDefinition resource type, sorting by connector API names stored in the Resource ID or API Name field lets you see how much each connection contributed to your usage.

## Data 360 Usage Types and Resource Types

Usage Types Reported in Resource Types    
| Data 360 Usage type | Usage type api name | Resource usage source | resource type |
| --- | --- | --- | --- |
| Batch Activations | DataCloud\_BatchActivationProcessed | Activations on segments | MarketSegmentActivationDef |
| Batch Calculated Insights | DataCloud\_BatchCI | Calculated Insights | MktCalcInsightObjectDef |
| Batch Data Pipeline | DataCloud\_BatchDataPipeline | Data ingestion via batch connectors | DataStreamDefinition |
| Batch Data Transforms | DataCloud\_BatchDataTransform | Data Transforms | MktDataTransformSetup |
| Batch Profile Unification | DataCloud\_BatchProfileUnification | Identity Resolution | IdentityResolutionDefinition |
| Data Share Rows Shared (Data Out) | DataCloud\_DataShareRowsShared | Data Shares | ExtDataShareDefinition |
| Inferences | DataCloud\_Inference | This category can be used by predictive AI | MktMLAIModel |
| Private Connect Data Processed | DataCloud\_BatchPrivateconnectBytesSent | Private Connect | OutboundNetworkConnection |
| Sub-second Real-Time Events & API | DataCloud\_RealTimeEventsAndAPI | Provided for real-time API calls. Not provided for processing real-time events. | DataGraphDefinition |
| Segmentation | DataCloud\_Segments | Segments | MarketSegmentDefinition |
| Streaming Actions (including lookups) | DataCloud\_StreamingActions | Data Actions | DataActionDefinition |
| Activation DMO - Streaming | DataCloud\_StreamingActivations | Activations on Data Model Objects | MarketSegmentActivationDef |
| Streaming Calculated Insights | DataCloud\_StreamingCI | Calculated Insights | MktCalcInsightObjectDef |
| Streaming Data Pipeline | DataCloud\_StreamingDataPipeline | Data ingestion via streaming connectors | DataStreamDefinition |
| Streaming Data Transforms | DataCloud\_StreamingDataTransform | Data Transforms | MktDataTransformSetup |
| Unstructured Data Processed | DataCloud\_UnstructuredDataProcessed | Search Index | DataSemanticSearchDef |

## Usage Types Not Reported in Resource Types

Usage Types Not Reported in Resource Types   
| Data 360 usage type | Usage type api name | Resource usage source |
| --- | --- | --- |
| Data Federation or Data Sharing Rows Accessed | DataCloud\_DataFedOrSharingRowsAccessed | Data Federation |
| Data Queries | DataCloud\_DataQueries | Any feature that queries Data 360 data |
| Storage Beyond Allocation | DataCloud\_Storage | Data 360 storage |
| Sub-second Real-Time Profiles & Entities | DataCloud\_RealTimeProfiles | Data Graphs |