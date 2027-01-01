---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 65335b380ebd177e85698b475dd8ee4442accd3d2383e1bd30ee9dd4a31d30ed
title: ConnectApi.CdpSegmentMemberOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_segment_member_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_segment_member_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b65d8572d817e33a8fe087ce1e4bb451ced4e6d57e2b4619c16911d5cc0da543
description: Data 360 segment member output.
---
# ConnectApi.CdpSegmentMemberOutput

Data 360 segment member output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| data | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CdpSegment​MemberRowOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_segment_member_row_output.htm "Data 360 segment member row output.")\> | Result data set. | 58.0 |
| endTime | Datetime | Query end time. | 58.0 |
| filter | String | Filter information for the query. | 58.0 |
| limit | Integer | Batch size information. | 58.0 |
| nextPageUrl | String | URL for the next page. | 58.0 |
| offSet | Integer | Offset information. | 58.0 |
| orderBy | String | Order by information. | 58.0 |
| rowCount | Integer | Total row count. | 58.0 |
| startTime | Datetime | Query start time. | 58.0 |
| totalCount | Integer | Total count of records. | 58.0 |