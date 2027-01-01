---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d956dd2f69bc54f8afd24d25670611c2b0baeec8e0f7162f58dc0be458b85969
title: ConnectApi.ReadBy
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_read_by.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_read_by.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c588eb3d64dca4c5bea2fa8ec3d20432a7634c71e0579fa0cf781cc2ef7a503
description: Information about who read the feed element and when.
---
# ConnectApi.ReadBy

Information about who read the feed element and when.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| lastReadDateByUser | Datetime | When the user last read the feed element in ISO 8601 format. | 40.0 |
| user | [ConnectApi.​UserSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm#apex_connectapi_output_user_summary "User summary.") | Information about the user who read the feed element. | 40.0 |

#### See Also

- [ConnectApi.ReadByPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_read_by_collection.htm "A collection of information about who read the feed element and when.")