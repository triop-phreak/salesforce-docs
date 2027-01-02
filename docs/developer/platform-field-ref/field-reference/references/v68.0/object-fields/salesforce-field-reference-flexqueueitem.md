---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e15c553a41160df665c842db0f6d9e7eaf97e0f89dc384dc7b982e5a3fab38f
title: FlexQueueItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flexqueueitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flexqueueitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0824a8c8b24ce37229ae9b3a37d3874ccd96feb217076f827e2a37e405044b4
products:
  - Salesforce Platform
---

# FlexQueueItem

Represents an asynchronous Apex job in the Apex flex queue. Provides information about the job type and flex queue position of the AsyncApexJob. This object is available in API version 36.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlexQueueItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flexqueueitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AsyncApexJobId`|Apex Job ID|reference| |18| | |
|`FlexQueueItemId`|Flex Queue Item Id|string| |255| | |
|`Id`|Flex Queue Item Id|id| |18| | |
|`JobPosition`|Job Position|int|9| | | |
|`JobType`|Job Type|picklist| |255| | |

