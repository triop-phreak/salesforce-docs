---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a1b426fae6eaf99c8cb6b9ade4b9560b315d7b24e1de374946f4c89c24a7d31
title: ConnectApi.AudienceTargetAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-audience-target-assignment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience-target-assignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a50d5a8919c5c00dbb194cf71036373ee392d399b4f7def43f4b7d0ccff36b26
products:
  - Salesforce Platform
---

# ConnectApi.AudienceTargetAssignment

Target assignments for a personalization audience.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`formulaScope`|[`ConnectApi.​FormulaScope`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-formula-scope.md)|Formula scope of the target.|51.0|
|`groupName`|String|Group name of the target. Groups bundle related target and audience pairs.|48.0|
|`id`|String|ID of the target.|48.0|
|`isMatch`|Boolean|Specifies whether the target matches the current context (`true`) or doesn’t (`false`).|48.0|
|`priority`|Integer|Priority of the target. Within a group, priority determines which target is returned if the user matches more than one audience.|48.0|
|`publishStatus`|[`ConnectApi.​PublishStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipublishstatus)|Publish status of the target. Values are:<ul><li>`Draft`</li><li>`Live`</li></ul>|48.0|
|`targetType`|String|Type of target, indicating the nature of the data being targeted.|48.0|
|`targetValue`|String|Value of the target.|48.0|
|`url`|String|URL to the target.|48.0|

**See Also**  


-   [ConnectApi.Audience](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-audience.md)

