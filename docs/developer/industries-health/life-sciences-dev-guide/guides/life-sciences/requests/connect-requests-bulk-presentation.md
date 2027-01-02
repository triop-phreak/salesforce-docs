---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ce88773998e063050ee0bb75daeaef6989bd3efb786b8e0c47f80c224d003b5
title: Bulk Presentation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-bulk-presentation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-bulk-presentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0d2a610af88370370b93e7fc334f98a4174ed8f56f34f99bc443953e428d635
products:
  - Life Sciences
---

# Bulk Presentation Input

Input representation for bulk presentation.

## Properties

|Property Name|Type|Description|Required|Available version|
|-------------|----|-----------|--------|-----------------|
|`activation​Date`|Datetime|Date when the presentation becomes active. If no value is provided, the default is the current date and time.|Optional|65.0|
|`custom​Fields`|Object|Map of custom field names and their values for the presentation.|Optional|65.0|
|`deactivation​Date`|Datetime|Date when the presentation becomes inactive.|Optional|65.0|
|`enable​Double​TapZoom`|Boolean|Indicates if double-tap zoom is enabled for the presentation (`true`) or not (`false`). The default value is `false`.|Optional|65.0|
|`enable​Pinch​Zoom`|Boolean|Indicates if pinch zoom is enabled for the presentation (`true`) or not (`false`).|Optional|65.0|
|`id`|String|ID of the presentation.|Optional|65.0|
|`name`|String|Name of the presentation.|Required|65.0|
|`player​Gesture`|String|Player gesture type. Possible values are:<ul><li>`TAPTOP`</li><li>`TAPBOTTOM`</li><li>`SWIPEUP`</li><li>`SWIPEDOWN`.</li></ul>|Optional|65.0|
|`public​Content​Name`|String|Public name for the content.|Optional|65.0|
|`public​Content​Url`|String|URL for the public content.|Optional|65.0|
|`sendBy​Email`|Boolean|Indicates if the presentation can be sent by email (`true`) or not (`false`).|Optional|65.0|
|`topics`|List\<String>|List of topics associated with the presentation. TopicAssignment must be enabled for Presentation before using this field.|Optional|65.0|

