---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 541347e293afffbc6d7276d88ec2d412555cce66c699c355759d0f43f82dac10
title: ConnectApi.CdpSegmentOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_segment_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_segment_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bade366939200f27f70791b9f6a9961664746d9335b65c950f7ebecff5a063e6
description: Segment.
---
# ConnectApi.CdpSegmentOutput

Segment.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| apiName | String | API name of the segment. | 56.0 |
| dataSpace | String | Data space of the segment. | 57.0 |
| description | String | Segment description. | 55.0 |
| developerName | String | Segment developer name. | 55.0 |
| displayName | String | Segment display name. | 57.0 |
| excludeCriteria | String | Segment exclude criteria. | 57.0 |
| includeCriteria | String | Segment include criteria. | 57.0 |
| includeDbt | [ConnectApi.​CdpSegment​DbtPipeline](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_segment_dbt_pipeline_output.htm "Segment dbt pipeline.") | Segment dbt pipeline. | 55.0 |
| lookalikeCriteria |  | Reserved for future use. | 56.0 |
| marketSegment​DefinitionId | String | ID of the market segment definition. | 55.0 |
| marketSegmentId | String | ID of the market segment. | 56.0 |
| nextPublish​DateTime | String | Date and time of the next segment publish. | 57.0 |
| publishInterval | String | Segment publish interval. | 55.0 |
| publishSchedule​EndDate | String | Publish schedule end date. | 55.0 |
| publishSchedule​StartDateTime | String | Publish schedule start date time. | 55.0 |
| publishStatus | String | Segment publish status. | 55.0 |
| segmentMembership​Dmo | [ConnectApi.​CdpSegmentMembership​TableOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_segment_membership_table_output.htm "Data 360 segment membership table.") | Segment membership tables. | 58.0 |
| segmentMembership​Table | String | Name of the segment membership table. | 56.0 |
| segmentOnApiName | String | API name of the SegmentOn entity. | 56.0 |
| segmentOnId | String | ID of the DMO segment. | 55.0 |
| segmentStatus | String | Segment status. | 55.0 |
| segmentType | String | Type of segment. | 56.0 |

#### See Also

- [ConnectApi.CdpSegmentContainerOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_segment_container_output.htm "Segment container.")