---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1411a1fcd651391b82924d31551f137a7d07d3dd1426df863446e1a98d0661a6
title: ConnectApi.Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-target.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-target.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cdffc21ea2e3cef273c18c6533892a2f32562e42e89ee9c00fe28381a5c6e51
products:
  - Salesforce Platform
---

# ConnectApi.Target

Personalization target information.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`audience`|[`ConnectApi.​AudienceTarget`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience-target.md)|Audience assigned to the target.|48.0|
|`formulaScope`|[`ConnectApi.​FormulaScope`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-formula-scope.md)|Formula scope of the target.|50.0|
|`groupName`|String|Group name of the target. Groups bundle related target and audience pairs.|48.0|
|`id`|String|ID of the target.|48.0|
|`priority`|Integer|Priority of the target. Within a group, priority determines which target is returned if the user matches more than one audience.|48.0|
|`publishStatus`|[`ConnectApi.​PublishStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipublishstatus)|Publish status of the target. Values are:<ul><li>`Draft`</li><li>`Live`</li></ul>|48.0|
|`scope`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​Scope`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-scope.md)>|List of scopes for the target.<br/>In version 50.0 and later, the `formulaScope` property returns this information.|48.0–49.0|
|`targetType`|String|Type of target, indicating the nature of the data being targeted.|48.0|
|`targetValue`|String|Value of the target.|48.0|
|`url`|String|URL to the target.|48.0|

**See Also**  


-   [ConnectApi.TargetCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-target-collection.md)

