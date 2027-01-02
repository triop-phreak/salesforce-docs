---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5500bbb0b45415a32d11c6a5ae5592284a7dbfba102799683831b8427f0be8f2
title: Bulk Presentation Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-bulk-presentation-input-patch.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-bulk-presentation-input-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b333d98cf45a5175de391681cc41c1321ab55435bd827b31ea38ebebbf4cc02
products:
  - Life Sciences
---

# Bulk Presentation Update Input

Input representation for bulk presentation update.

## Properties

|Property Name|Type|Description|Required|Available version|
|-------------|----|-----------|--------|-----------------|
|`activation​Date`|Datetime|Date when the presentation becomes active.|Optional|65.0|
|`custom​Fields`|Object|Map of custom field names and their values for the presentation.|Optional|65.0|
|`deactivation​Date`|Datetime|Date when the presentation becomes inactive.|Optional|65.0|
|`enable​Double​TapZoom`|Boolean|Indicates if double-tap zoom is enabled for the presentation (`true`) or not (`false`).|Optional|65.0|
|`enable​Pinch​Zoom`|Boolean|Indicates if pinch zoom is enabled for the presentation (`true`) or not (`false`).|Optional|65.0|
|`id`|String|ID of the presentation.|Required|65.0|
|`name`|String|Name of the presentation.|Optional|65.0|
|`player​Gesture`|String|Player gesture type. Possible values are:<ul><li>`TAPTOP`</li><li>`TAPBOTTOM`</li><li>`SWIPEUP`</li><li>`SWIPEDOWN`.</li></ul>|Optional|65.0|
|`public​Content​Name`|String|Public name for the content.|Optional|65.0|
|`public​Content​Url`|String|URL for the public content.|Optional|65.0|
|`sendBy​Email`|Boolean|Indicates if the presentation can be sent by email (`true`) or not (`false`).|Optional|65.0|
|`topics`|List\<String>|List of topics associated with the presentation.|Optional|65.0|

