---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1e69f1207ac3d201aafea70f547185fcf329f66e67fffd56c4ce5b985deabe6
title: ConnectApi.CdpIdentityResolutionRunNowOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-identity-resolution-run-now-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-run-now-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42fa77abd74af4d0304b376d17b5484cd5082ae67ac0e56e1380c6f9007a4670
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionRunNowOutput

Identity resolution ruleset run now output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`resultCode`|[`ConnectApi.​CdpIdentityResolution​RunNowResultCode`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpidentityresolutionrunnowresultcode)|Result of an identity resolution ruleset job run. Values are:<ul><li>`ExceededMaximumNumberOf​SuccessfulRunsAllowedIn24Hours`</li><li>`IdentityResolutionJobIsAlready​Running`</li><li>`NoPendingChangesJobRunSkipped`</li><li>`SuccessfullySubmittedIdentity​ResolutionJobRunRequest`</li></ul>|57.0|

