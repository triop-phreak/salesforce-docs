---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8082a6fa22564b2795d7889b2d6618e492782533c7a9b72da96ef11f09deb9b
title: ConnectApi.QuestionAndAnswersCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-question-and-answers-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-question-and-answers-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42ecf7080bcc47d86d33b03c93d02de4dd94d5922fc741952231dd5624e5467d
products:
  - Salesforce Platform
---

# ConnectApi.QuestionAndAnswersCapabilityInput

Create or edit a question feed element or set the best answer of the existing question feed element.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capability.md#connectapifeedelementcapabilityinput).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`bestAnswerId`|String|A comment ID to use as a best answer for a question feed element. The best answer comment must already exist on the question feed element.|Required to update a feed element.<br/>Not supported when posting a feed element.|32.0|
|`questionTitle`|String|Title for a question feed element.<br/>To edit the title of a question, use [`updateFeedElement(communityId, feedElementId, feedElement)`](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-chatterfeeds-static-methods.md#updatefeedelementcommunityid-feedelementid-feedelement). Editing question titles is supported in version 34.0 and later.|Required to post a feed element. <br/>Not supported when updating a feed element.|32.0|

**See Also**  


-   [Edit a Question Title and Post](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-question-title-post.html)
-   [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md)

