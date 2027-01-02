---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb584d6185066066e3f836f74e7d085bdb9536092fc6699b569fe65edc48bf06
title: ConnectApi.StatusCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-status-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-status-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4196d7b7146fe3a7ff61b14fc8964dfa531a473f205a3508ed5b5bb1635d4193
products:
  - Salesforce Platform
---

# ConnectApi.StatusCapabilityInput

Change the status of a feed post or comment.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capability.md#connectapifeedelementcapabilityinput).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`feedEntityStatus`|[`ConnectApi.​FeedEntityStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedentitystatus)|Status of the feed post or comment. Values are:<ul><li>`Draft`—The feed post isn’t published but is visible to the author and users with Modify All Data or View All Data permission. Comments can’t be drafts.</li><li>`Isolated`—The feed post or comment is isolated, and only admins can see it.</li><li>`PendingReview`—The feed post or comment isn’t approved yet and therefore isn’t published or visible.</li><li>`Published`—The feed post or comment is approved and visible.</li></ul><br/>Posts that have a status of `PendingReview` or `Published` can’t be changed to a status of `Draft` and vice versa. Only admins can change the status of a post or comment to or from `Isolated` status.|Required|37.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md)

