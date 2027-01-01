---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: aedacd77d910bb7d6f1a6755c7b111e98ed95c9f3ba590930f3d857bfda9f856
title: ConnectApi.AudienceCriterionValueInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_audience_criterion_value.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_audience_criterion_value.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ead7e94161d96be0c70a93324301091def092f9a9dec6177f22ae1d961467109
description: Audience criterion value.
---
# ConnectApi.AudienceCriterionValueInput

Audience criterion value.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| audienceId | String | ID of an audience. | Required if creating or updating an audience with the Audience criterion type. | 53.0 |
| city | String | City of a user. | Optional if creating or updating an audience with the GeoLocation criterion type | 48.0 |
| country | String | Country of a user. | Required if creating or updating an audience with the GeoLocation criterion type | 48.0 |
| domainId | String | Domain ID of a user. | Required if creating or updating an audience with the Domain criterion type | 48.0 |
| entityField | String | Field of an object. | Required if creating or updating an audience with the FieldBased criterion type | 48.0 |
| entityType | String | Type of object. | Required if creating or updating an audience with the FieldBased criterion type | 48.0 |
| fieldValue | String | Value of a field. | Required if creating or updating an audience with the FieldBased criterion type | 48.0 |
| isEnabled | Boolean | Specifies whether the permission is enabled (true) or not (false) for a user. | Required if creating or updating an audience with the Permission criterion type | 48.0 |
| permission | String | Valid API name of a standard user or custom permission. | Required if creating or updating an audience with the Permission criterion type | 48.0 |
| profileId | String | Profile ID of a user. | Required if creating or updating an audience with the Profile criterion type | 48.0 |
| subdivision | String | Subdivision of a user. | Required if creating or updating an audience with the GeoLocation criterion type and using the city property | 48.0 |

#### See Also

- [ConnectApi.AudienceCriterionInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_audience_criterion.htm "Personalization audience criterion.")