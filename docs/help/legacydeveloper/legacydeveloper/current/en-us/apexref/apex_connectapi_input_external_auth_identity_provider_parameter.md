---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 72ee71f91d5570359bd5fa776f721cf14b73fec0d4e8d0771ab12d2ef9819bc5
title: ConnectApi.ExternalAuthIdentityProviderParameterInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_external_auth_identity_provider_parameter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_external_auth_identity_provider_parameter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: af07cccbfc1f3c202672e82833755e34ea0662519d92eff6badc86537bf63477
description: External auth identity provider parameter input.
---
# ConnectApi.ExternalAuthIdentityProviderParameterInput

External auth identity provider parameter input.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| parameterName | String | The name of the external auth identity provider parameter. | Required | 63.0 |
| parameterType | [ConnectApi.​ExternalAuth​IdentityProvider​ParameterType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ExternalAuthIdentityProviderParameterTypeEnum) | Parameter type for an external auth identity provider. | Required | 63.0 |
| parameterValue | String | If parameterType describes a literal value then the literal value is stored in this property. | Optional | 63.0 |
| sequenceNumber | Integer | Specifies the order of parameters to apply when an external auth identity provider has more than one parameter. Priority is from lower to higher numbers, for example, 1 is the highest priority. | Optional | 63.0 |

#### See Also

- [ConnectApi.ExternalAuthIdentityProviderInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_external_auth_identity_provider.htm "External auth identity provider input.")