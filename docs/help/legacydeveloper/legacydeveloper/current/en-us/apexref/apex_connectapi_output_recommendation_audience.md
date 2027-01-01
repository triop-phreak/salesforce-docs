---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f0388cb9076c845e40dfe76ae310a15bc4e6d503e2402a69c8e62d813471d464
title: ConnectApi.RecommendationAudience
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_recommendation_audience.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recommendation_audience.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25e95102abd9a4b7c3bc03e61ecf77ed3a4e125591afbbbd03c9c3194f29e22b
description: A custom recommendation audience.
---
# ConnectApi.RecommendationAudience

A custom recommendation audience.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| criteria | [ConnectApi.AudienceCriteria](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience_criteria.htm "Custom recommendation audience criteria.") | The criteria for the custom recommendation audience type. | 36.0 |
| id | String | 18-character ID of the custom recommendation audience. | 35.0 |
| memberCount | Integer | Number of members in the custom recommendation audience.**Important**: This property is available only in version 35.0. In version 36.0 and later, this property is available in [ConnectApi.CustomListAudienceCriteria](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_custom_list_audience_criteria.htm "Criteria for the custom list type of custom recommendation audience.").Members of the custom recommendation audience. | 35.0 only |
| members | [ConnectApi.​UserReferencePage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_reference_collection.htm#apex_connectapi_output_user_reference_collection "A list of user references.") | **Important**: This property is available only in version 35.0. In version 36.0 and later, this property is available in [ConnectApi.CustomListAudienceCriteria](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_custom_list_audience_criteria.htm "Criteria for the custom list type of custom recommendation audience.").Members of the custom recommendation audience. | 35.0 only |
| modifiedBy | [ConnectApi.User](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_User.htm#apex_connectapi_output_User "User.") | User who last modified the custom recommendation audience. | 36.0 |
| modifiedDate | Datetime | ISO 8601 format date string, for example, 2011-02-25T18:24:31.000Z. | 36.0 |
| name | String | Name of the custom recommendation audience. | 35.0 |
| url | String | URL to the custom recommendation audience. | 35.0 |

#### See Also

- [ConnectApi.RecommendationAudiencePage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recommendation_audience_collection.htm "A list of custom recommendation audiences.")