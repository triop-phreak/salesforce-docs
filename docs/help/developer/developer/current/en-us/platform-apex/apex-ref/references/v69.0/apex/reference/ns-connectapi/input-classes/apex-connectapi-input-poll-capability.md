---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de5e4e4e05df8671ec7ff619b87b150d09bdd450eb064d85d36429390a760f7e
title: ConnectApi.PollCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-poll-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-poll-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7750ea40056bd9aae52426d6ea8aefbb885e2edd1d88074fdcfe5187ed8984b
products:
  - Salesforce Platform
---

# ConnectApi.PollCapabilityInput

Create, update, or vote on a poll on a feed element.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capability.md#connectapifeedelementcapabilityinput).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`choices`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>|The choices used to create a new poll. You must specify 2–10 poll choices for each poll.|Required for creating a poll|32.0|
|`myChoiceId`|String|ID of an existing choice on the feed poll. Used to vote on an existing poll.|Required for voting on a poll|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md)

