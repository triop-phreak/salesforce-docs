---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5a46eaa0aeb9af3fcb7dabc3fc2bcf4c613677aa88d6516b95db0b9a5063d24f
title: ConnectApi.UserReferencePage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_reference_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_reference_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 147b3a132de043c7949bb791faa84b851ca8ad96b4983902967d4d2bcbec41f0
description: A list of user references.
---
# ConnectApi.UserReferencePage

A list of user references.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | URL to the current page. | 35.0 |
| nextPageUrl | String | URL to the next page. | 35.0 |
| previousPageUrl | String | URL to the previous page. | 35.0 |
| userCount | Integer | Number of users in the collection. | 35.0 |
| users | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​Reference](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_reference.htm#apex_connectapi_output_reference "Reference to a record.")\> | A collection of user references. | 35.0 |

#### See Also

- [ConnectApi.CustomListAudienceCriteria](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_custom_list_audience_criteria.htm "Criteria for the custom list type of custom recommendation audience.")