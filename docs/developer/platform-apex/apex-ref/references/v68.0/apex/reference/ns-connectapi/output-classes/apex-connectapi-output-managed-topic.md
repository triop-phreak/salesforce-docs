---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34a7a30f1cd0318f71cf73a1bb9d2c61d4fd13c154ba92afe62675cfbcf1685c
title: ConnectApi.ManagedTopic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-topic.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-topic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5827ec47f560414d2e7a6b6cc0d1a33b690e3788e3e85a782f571729c14d57e3
products:
  - Salesforce Platform
---

# ConnectApi.ManagedTopic

Represents a managed topic in an Experience Cloud site.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`children`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedTopic`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-topic.md)>|Children managed topics of the managed topic; `null` if the `depth` request parameter isn’t specified or is `1`.|35.0|
|`id`|String|ID of managed topic.|32.0|
|`managedTopicType`|[`ConnectApi.Managed​Topic​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimanagedtopictype)|Type of managed topic.<ul><li>`Content`—Topics that are associated with native content.</li><li>`Featured`—Topics that are featured, for example, on the Experience Cloud site home page, but don’t provide overall navigation.</li><li>`Navigational`—Topics that display in a navigational menu in the Experience Cloud site.</li></ul>|32.0|
|`parent`|[`ConnectApi.Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|Parent managed topic of the managed topic.|35.0|
|`topic`|[`ConnectApi.​Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topic.md)|Information about the topic.|32.0|
|`url`|String|Connect REST API URL to the managed topic.|32.0|

**See Also**  


-   [ConnectApi.ManagedTopicCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-topic-collection.md)

