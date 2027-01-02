---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 505aee0478706543d18315c7f6f3ab790f2c6f5eceb9e5882cfe8e3a67c44ab0
title: ConnectApi.CdpIdentityResolutionOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-identity-resolution-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ed6608acd5a92c4ed8cfa74475cb2b8e65819a02e3abcdb7ad47e590126932a
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionOutput

Identity resolution ruleset.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`anonymousUnified​Profiles`|Long|Count of anonymous unified profiles created by running the identity resolution ruleset.|57.0|
|`configurationType`|[`ConnectApi.​CdpIdentityResolution​ConfigurationType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpidentityresolutionconfigurationtype)|Source object for an identity resolution ruleset. Values are:<ul><li>`Account`</li><li>`Individual`</li></ul>|57.0|
|`consolidationRate`|Double|Consolidation rate resulting from the run of an identity resolution ruleset.|57.0|
|`dataSpaceName`|String|Data space used as source data for an identity resolution ruleset.|57.0|
|`description`|String|Description of the identity resolution ruleset.|57.0|
|`doesRun​Automatically`|Boolean|Specifies whether automatic job run scheduling is enabled for the ruleset (`true`) or not (`false`). If unspecified, defaults to `false`.|57.0|
|`id`|String|Identity resolution ruleset's ID. This is not the identity resolution's extended ruleset ID (`rulesetId`).|57.0|
|`knownUnified​Profiles`|Long|Count of known unified profiles created by running the identity resolution ruleset.|57.0|
|`label`|String|User friendly name of the identity resolution ruleset.|57.0|
|`lastJobCompleted`|Datetime|Date and time the last job completed.|57.0|
|`lastJobStatus`|String|Last job's status. Possible values are:<ul><li>`SUCCESS`</li><li>`IN_PROGRESS`</li><li>`FAIL`</li><li>`SCHEDULED`</li><li>`SKIPPED`</li></ul>|57.0|
|`matchRules`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​MatchRuleOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-match-rule-outpu.md)>|List of match rules.|57.0|
|`matchedSource​Profiles`|Long|Count of matched source profiles identified by running the identity resolution ruleset.|57.0|
|`objectApiName`|String|Object name of the identity resolution ruleset.|57.0|
|`reconciliationRules`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​ReconciliationRuleOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-reconciliation-rule-outpu.md)>|List of reconciliation rules.|57.0|
|`rulesetId`|String|Extension ID of a ruleset. The ruleset ID must be unique and no longer than 4 characters. This ID is not the identifying ID for the ruleset.|57.0|
|`rulesetStatus`|String|Status of a ruleset job. Possible values are:<ul><li>`NEW`</li><li>`PUBLISHING`</li><li>`PUBLISHED`</li><li>`ERROR`</li><li>`DELETING`</li><li>`DELETE_FAILED`</li></ul>|57.0|
|`sourceProfiles`|Long|Count of source profiles that were processed by a ruleset job.|57.0|
|`totalUnifiedProfiles`|Long|Count of unified profiles created by running the identity resolution ruleset.|57.0|

**See Also**  


-   [ConnectApi.CdpIdentityResolutionsOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-cdp-identity-resolutions-output.md)

