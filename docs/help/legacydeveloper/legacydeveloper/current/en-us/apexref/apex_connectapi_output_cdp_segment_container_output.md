---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 65179acc7a93cd8bebbc648db4dfda6ad66f8be97ff56d0486299881fee84851
title: ConnectApi.CdpSegmentContainerOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_segment_container_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_segment_container_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9672af4c19dc26a4442ec96471647108e6ec18672b2b60e4b4eb5b0d64621e75
description: Segment container.
---
# ConnectApi.CdpSegmentContainerOutput

Segment container.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| batchSize | Integer | Number of items returned. | 56.0 |
| offset | Integer | Number of rows skipped before returning results. | 56.0 |
| orderByExpression | String | Expression indicating how results are ordered. | 56.0 |
| segments | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CdpSegmentOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_segment_output.htm "Segment.")\> | List of segments. | 55.0 |

#### See Also

- [getSegment(segmentApiName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpSegment_static_methods.htm#apex_ConnectAPI_CdpSegment_getSegment_3 "Get a segment by API name.")
- [getSegmentById(segmentId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpSegment_static_methods.htm#apex_ConnectAPI_CdpSegment_getSegmentById "Get a segment by ID.")
- [getSegments()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpSegment_static_methods.htm#apex_ConnectAPI_CdpSegment_getSegments_2 "Get segments.")
- [getSegmentsPaginated(batchSize, offset, orderBy)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpSegment_static_methods.htm#apex_ConnectAPI_CdpSegment_getSegmentsPaginated_4 "Get an ordered batch of paginated segments.")
- [getSegmentsPaginated(batchSize, offset, orderBy, dataspace)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpSegment_static_methods.htm#apex_ConnectAPI_CdpSegment_getSegmentsPaginated_5 "Get an ordered batch of paginated segments in a dataspace.")
- [getSegmentsFilteredPaginated(batchSize, offset, orderBy, filters)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpSegment_static_methods.htm#apex_ConnectAPI_CdpSegment_getSegmentsFilteredPaginated_6 "Get an ordered and filtered batch of paginated segments.")
- [getSegmentsFilteredPaginated(batchSize, offset, orderBy, dataspace, filters)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpSegment_static_methods.htm#apex_ConnectAPI_CdpSegment_getSegmentsFilteredPaginated_7 "Get an ordered and filtered batch of paginated segments in a dataspace.")