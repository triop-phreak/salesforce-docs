---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 950df62d5400bfb3ca2e69e9d1c75afbaac018489f50ba40f2b9beea18f66774
title: ConnectApi.TopicEndorsement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-topicendorsement.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topicendorsement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 910c689994ff84cdbc3021f30c849c621c849582db2f6a8b7023abeaaecfef49
products:
  - Salesforce Platform
---

# ConnectApi.TopicEndorsement

Represents one user endorsing another user for a single topic.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`endorsee`|[`ConnectApi.​User​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|User being endorsed.|30.0|
|`endorsementId`|String|18-character ID of the endorsement record.|30.0|
|`endorser`|[`ConnectApi.​User​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|User performing the endorsement.|30.0|
|`topic`|[`ConnectApi.​Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topic.md)|Topic the user is being endorsed for.|30.0|
|`url`|String|URL to the resource for the endorsement record.|30.0|

