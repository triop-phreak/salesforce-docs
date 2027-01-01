---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 38ca4e78a469433859100754f4ae8489442cc603da011f39d8cd4838120b5f83
title: ConnectApi.NamedCredentialParameterInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_named_credential_parameter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_named_credential_parameter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e68c59485ab7d59403225c148d8d53fac2d8ea293e664ecf21db44332c8f218c
description: Named credential parameter input.
---
# ConnectApi.NamedCredentialParameterInput

Named credential parameter input.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| id | String | ID of the parameter. | Optional | 58.0 |
| parameter​Description | String | Description of the parameter. | Optional | 58.0 |
| parameterName | String | Name of the parameter. | Required | 58.0 |
| parameterType | [ConnectApi.​NamedCredential​ParameterType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#NamedCredentialParameterTypeEnum) | Type of named credential parameter. | Required | 58.0 |
| parameterValue | String | Value of the parameter. | Required | 58.0 |

#### See Also

- [ConnectApi.NamedCredentialInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_named_credential.htm "Input used to create or update a named credential.")