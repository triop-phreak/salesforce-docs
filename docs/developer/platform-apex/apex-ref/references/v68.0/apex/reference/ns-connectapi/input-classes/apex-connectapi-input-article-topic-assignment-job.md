---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a37f396d987a07b65381ec2c7fec6f9149fa8bbdfe9aa5823d76ee97a76fa5f
title: ConnectApi.ArticleTopicAssignmentJobInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-article-topic-assignment-job.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-article-topic-assignment-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43fdca680deffc4b61e8a770fc2f1be5f0e2c58cf8a89aa24e6a5900d17ac0d8
products:
  - Salesforce Platform
---

# ConnectApi.ArticleTopicAssignmentJobInput

An article and topic assignment job.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`operation`|[`ConnectApi.​ArticleTopicJobType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiarticletopicjobtype)|Type of operation to perform on articles and topics. Values are:<ul><li>`AssignTopicsToArticle`—Assign topics to articles in a data category.</li><li>`UnassignTopicsFromArticle`—Unassign topics from articles in a data category.</li></ul>|Required|40.0|
|`topicNames`|[`ConnectApi.TopicNamesInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-topic-name-collection.md)|List of topic names to assign to or unassign from articles.|Required|40.0|

