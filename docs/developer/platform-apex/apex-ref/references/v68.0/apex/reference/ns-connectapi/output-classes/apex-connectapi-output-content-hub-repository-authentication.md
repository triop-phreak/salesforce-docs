---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b07da118aee0e7a448d597c0581336edf02630d78b68bf23a30ee907e6361be
title: ConnectApi.ContentHubRepositoryAuthentication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-content-hub-repository-authentication.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-hub-repository-authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08672d875f983d53aa6afc2b39621177439e8fd268ee83a38bc3ceffcedd03d5
products:
  - Salesforce Platform
---

# ConnectApi.ContentHubRepositoryAuthentication

Authentication information for a repository.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`authFlowUrl`|String|Depends on the `authProtocol`.<br/><ul><li>`NoAuthentication`—`null`.</li><li>`Oauth`—URL to start the OAuth flow.</li><li>`Password`—URL to the authentication settings for external systems.</li></ul>|40.0|
|`authProtocol`|[ConnectApi.​ContentHubAuthentication​Protocol](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontenthubauthenticationprotocol)|Authentication protocol used for the repository. Values are:<ul><li>`NoAuthentication`—Repository doesn’t require authentication.</li><li>`Oauth`—Repository uses OAuth authentication protocol.</li><li>`Password`—Repository uses user name and password authentication protocol.</li></ul>|40.0|
|`userHas​AuthSettings`|Boolean|Specifies whether the user has credentials or the administrator configured the external data source to use the same set of credentials for every user (`true`). Otherwise, `false`.|40.0|

**See Also**  


-   [ConnectApi.ContentHubRepository](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-content-hub-repository.md)

