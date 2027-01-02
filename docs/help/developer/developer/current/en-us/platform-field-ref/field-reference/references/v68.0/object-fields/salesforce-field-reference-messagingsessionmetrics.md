---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 497ffe49e9adbf0286f7d12d8b8e15b8917c738da17b1df70c447fedd4d4e9a5
title: MessagingSessionMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-messagingsessionmetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-messagingsessionmetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80f7fea914486384594feacdd74a23fb2271985021ed5cab40ad316cd7a34ec1
products:
  - Salesforce Platform
---

# MessagingSessionMetrics

Represents a metric gathered about a specific enhanced messaging session, such as average agent response time. This object is available starting in October 2024 in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MessagingSessionMetrics](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingsessionmetrics.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Messaging Session Metrics ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MessagingSessionId`|Messaging Session ID|reference| |18| | |
|`MessagingSessionMetricType`|Messaging Session Metric Type|picklist| |255| | |
|`MessagingSessionMetricValue`|Messaging Session Metric Value|int|9| | | |
|`Name`|Messaging Session Metrics Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

