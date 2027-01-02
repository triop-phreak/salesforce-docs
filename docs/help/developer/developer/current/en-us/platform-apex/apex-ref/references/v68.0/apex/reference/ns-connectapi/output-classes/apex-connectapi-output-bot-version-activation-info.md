---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d04bc17040ca5eb3a2ff751411947e6e85ec276904f601392e85476701ac9ed
title: ConnectApi.BotVersionActivationInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-bot-version-activation-info.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-bot-version-activation-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1773305ce11b5b2b8b43ca32e345b699fce450ca32fdb8188396071e19424ed
products:
  - Salesforce Platform
---

# ConnectApi.BotVersionActivationInfo

Success or failure information of the bot version activation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isActivated`|Boolean|Indicates whether the bot is active or not.|51.0|
|`messages`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Failure messages.|50.0|
|`success`|Boolean|Indicates whether the activation was successful or not.|50.0|

