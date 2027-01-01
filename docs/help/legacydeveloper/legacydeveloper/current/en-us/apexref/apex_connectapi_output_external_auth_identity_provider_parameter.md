---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: bbfa5182d4288dba666590b7fe4c0c1443cfb25244cb852a9f642cc562efdcc0
title: ConnectApi.ExternalAuthIdentityProviderParameter
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_external_auth_identity_provider_parameter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_external_auth_identity_provider_parameter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4d8b620e723dcb31bc7fa4ef5777fbad879c6b1572d433417e3b7153135d01d
description: External auth identity provider parameter.
---
# ConnectApi.ExternalAuthIdentityProviderParameter

External auth identity provider parameter.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| parameterName | String | The name of the external auth identity provider parameter. | 63.0 |
| parameterType | [ConnectApi.​ExternalAuth​IdentityProvider​ParameterType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ExternalAuthIdentityProviderParameterTypeEnum) | Parameter type for an external auth identity provider. | 63.0 |
| parameterValue | String | If parameterType describes a literal value then the literal value is stored in this property. | 63.0 |
| sequenceNumber | Integer | Specifies the order of parameters to apply when an external auth identity provider has more than one parameter. Priority is from lower to higher numbers, for example, 1 is the highest priority. | 63.0 |

#### See Also

- [ConnectApi.ExternalAuthIdentityProvider](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_external_auth_identity_provider.htm "External auth identity provider.")