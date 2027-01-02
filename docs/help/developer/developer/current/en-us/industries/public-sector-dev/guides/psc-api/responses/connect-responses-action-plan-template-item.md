---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed50f814a046f43381f77afd67d03b25c3843c25b3e758bd42b0d327a67c93a7
title: Action Plan Template Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-action-plan-template-item.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-action-plan-template-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1efd5582964bdf30ef0e7d2fd7f93821a1b664bdbe9879e77900127d4a6db4a4
products:
  - Public Sector
---

# Action Plan Template Item

Output representation of an item on an action plan template version.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionPlanTemplate​Version`|String|Version of the action plan template item.|Small, 56.0|56.0|
|`displayOrder`|Integer|Order in which this item is displayed within the action plan template version.|Small, 56.0|56.0|
|`id`|String|Unique identifier for this action plan template item record.|Small, 56.0|56.0|
|`isRequired`|Boolean|Indicates whether the task created from this template item is required (`true`) or not (`false`).|Small, 56.0|56.0|
|`itemEntityType`|String|Type of action plan template item entity. Always set to Task.<br/>Possible values are:<br/><ul><li>`AssessmentTask`</li><li>`RecordAction`</li><li>`SignatureTask`</li><li>`Task`</li></ul>|Small, 56.0|56.0|
|`name`|String|Name of the action plan template item record.|Small, 56.0|56.0|

