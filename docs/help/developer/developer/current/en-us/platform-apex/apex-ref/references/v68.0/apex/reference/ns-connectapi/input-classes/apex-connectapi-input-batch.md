---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a617151fe0e5d7852aa1b6866944c408cec94afcd0b584f5c42dee636542a36
title: ConnectApi.BatchInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-batch.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-batch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e16ac133f8232edcb564f9fa65cc6c5434160d30ea96ba1e496d76c787a889e4
products:
  - Salesforce Platform
---

# ConnectApi.BatchInput

Construct a set of inputs to be passed into a method at the same time.

Use this constructor when there isn’t a binary input:


```apex
ConnectApi.BatchInput(Object input)
```

Use this constructor to pass one binary input:


```apex
ConnectApi.BatchInput(Object input, ConnectApi.BinaryInput binary)
```

Use this constructor to pass multiple binary inputs:


```apex
ConnectApi.BatchInput(Object input, List<ConnectApi.BinaryInput> binaries)
```

The constructors takes these parameters:

|Argument|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`input`|Object|An individual input object to be used in the batch operation. For example, for `postFeedElementBatch()`, this should be `ConnectApi.FeedElementInput`.|32.0|
|`binary`|[`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-binary.md)|A binary file to associate with the input object.|32.0|
|`binaries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-binary.md)>|A list of binary files to associate with the input object.|32.0|

**See Also**  


-   [Post a Batch of Feed Elements](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-batch.html)
-   [Post a Batch of Feed Elements with a New (Binary) File](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-batch-binary.html)

