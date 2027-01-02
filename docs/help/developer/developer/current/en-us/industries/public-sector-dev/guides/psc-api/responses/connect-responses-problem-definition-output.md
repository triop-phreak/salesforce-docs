---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94d14b8afab64195cda0a250286a6b67cb50a72dfc0515b6ca78af17f2be61bb
title: Problem Definition Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-problem-definition-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-problem-definition-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d237e30bce548021137b03ec999ae14f294f3ba0dd5c2f4172e9020771f7a3ea
products:
  - Public Sector
---

# Problem Definition Output

Output representation of the problem definition.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`associatedAction​PlanTemplates`|[Action Plan Template List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-action-plan-template.md)|Details of associated action plan template records.|Small, 57.0|57.0|
|`associatedGoal​Definitions`|[Goal Definition List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-goal-definition-list.md)|Details of the associated goal definition records.|Small, 57.0|57.0|
|`category`|String|Category of the problem definition.|Small, 57.0|57.0|
|`codeId`|String|Code ID of the problem definition.|Small, 57.0|57.0|
|`description`|String|Description of the problem definition.|Small, 57.0|57.0|
|`id`|String|Record ID of the problem definition.|Small, 57.0|57.0|
|`isActive`|Boolean|Indicates whether the status of the problem definition is active (`true`) or not (`false`).|Small, 57.0|57.0|
|`name`|String|Name of the problem definition.|Small, 57.0|57.0|
|`priority`|String|Priority of the problem definition.<br/>Possible values are:<br/><ul><li>`High`</li><li>`Low`</li></ul>|Small, 57.0|57.0|
|`usageType`|String|Usage type of the problem definition.|Small, 57.0|57.0|

