---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15df98a1c15438b3b625f818e0511ea826f3829ac44b172beb1d32c4a50b440e
title: ConnectApi.CredentialValueInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-credential-value.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-credential-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a08bb99e5481706fb9fd81913445b22802fdbf152d4dc13d66d3f794f907967
products:
  - Salesforce Platform
---

# ConnectApi.CredentialValueInput

Credential value input.

Authentication protocols have credential allowlists and encryption rules.

-   `AwsSv4`—`awsAccessKeyId` (not encrypted), `awsSecretAccessKey` (encrypted), `awsRoleArn` (not encrypted)
-   `Custom`—Any credential name is valid (user sets encryption rules)

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`encrypted`|Boolean|Specifies whether the value of the credential is encrypted (`true`) or not (`false`).|Required|56.0|
|`revision`|Integer|Revision number of a short-lived credential, such as OAuthToken. If the provided revision isn’t the latest version, the authentication endpoint refreshes the credential.|Optional|58.0|
|`value`|String|Value of the credential.|Required|56.0|

**See Also**  


-   [ConnectApi.CredentialInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-credential.md)

