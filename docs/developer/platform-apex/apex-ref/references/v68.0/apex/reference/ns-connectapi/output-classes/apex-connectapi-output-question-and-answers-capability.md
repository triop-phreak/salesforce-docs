---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ab98401804c3e1dfafe8089d37d9482b49802f8ace8d4be8466b3f6fd86ca38
title: ConnectApi.QuestionAndAnswersCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-question-and-answers-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-question-and-answers-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8589134323a6b9680cae74e712402fa09e4eda68911eaf84a1e0a97679e98ec9
products:
  - Salesforce Platform
---

# ConnectApi.QuestionAndAnswersCapability

If a feed element has this capability, it has a question and comments on the feed element are answers to the question.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`bestAnswer`|[`ConnectApi.​Comment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comment.md#connectapicomment)|Comment selected as the best answer for the question.|32.0|
|`bestAnswer​SelectedBy`|[`ConnectApi.​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md#connectapiusersummary)|User who selected the best answer for the question.|32.0|
|`canCurrentUser​SelectOrRemove​BestAnswer`|Boolean|Indicates whether the context user can select or remove a best answer (`true`) or not (`false`).|32.0|
|`candidateAnswers`|[`ConnectApi.CandidateAnswersStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-candidate-answers-status.md)|Status of candidate answers for the question.|41.0|
|`escalatedCase`|[`ConnectApi.​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|If a question post is escalated, this is the case to which it was escalated.|33.0|
|`questionTitle`|String|Title for the question.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

