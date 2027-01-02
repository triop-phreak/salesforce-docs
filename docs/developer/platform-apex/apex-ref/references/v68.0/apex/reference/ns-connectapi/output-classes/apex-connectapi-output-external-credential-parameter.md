---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2da23f3e17582093ff1131845777d523f451fc4982eae052f963bf42a902edd
title: ConnectApi.ExternalCredentialParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-external-credential-parameter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-credential-parameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40ccb58d1125b53efa016aa56baed0e71f371f33640dcc16ce51f21ceefcad66
products:
  - Salesforce Platform
---

# ConnectApi.ExternalCredentialParameter

External credential parameter.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`id`|String|Parameter ID.|58.0|
|`parameterDescription`|String|Parameter description.|58.0|
|`parameterName`|String|Parameter name. If the `parameterType` is `AuthParameter`, valid values are:<ul><li>`AwsAccountId`—Valid for AwsSv4.</li><li>`AwsProfileArn`—Valid for AwsSv4 with RolesAnywhere.</li><li>`AwsRegion`—Valid for AwsSv4.</li><li>`AwsService`—Valid for AwsSv4.</li><li>`AwsStsDuration`—Valid for AwsSv4 with STS or RolesAnywhere.</li><li>`AwsStsExternalId`—Valid for AwsSv4 with STS.</li><li>`AwsTrustAnchorArn`—Valid for AwsSv4 with RolesAnywhere.</li><li>`Scope`—Valid for OAuth.</li></ul>Other parameter types can be any value.|57.0|
|`parameterType`|[`ConnectApi.​ExternalCredential​ParameterType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiexternalcredentialparametertype)|Parameter type of the external credential.|57.0|
|`parameterValue`|String|Parameter value. If the `parameterType` is `JwtBodyClaim` or `JwtHeaderClaim`, the parameter value can contain formulas. If the `parameterType` is `AuthProvider` or `SigningCertificate`, the parameter value is the fully qualified entity name of the corresponding entity.|57.0|

**See Also**  


-   [ConnectApi.ExternalCredential](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-external-credential.md)

