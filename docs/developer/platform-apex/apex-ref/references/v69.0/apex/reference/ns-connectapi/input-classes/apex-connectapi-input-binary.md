---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0e2ab08d425bfdfe9e514192c786ee1e8e1f414ee706dc80b87820e2867c532
title: ConnectApi.BinaryInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-binary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-binary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84d6148a723d8e969ae05e08b4f1e06956915f1d20dba53e62d60f580f0a7c0b
products:
  - Salesforce Platform
---

# ConnectApi.BinaryInput

Create a `ConnectApi.BinaryInput` object to attach files to feed items and comments, to add repository files, to create managed content, and to replace managed content variants.

The constructor is:


```apex
ConnectApi.BinaryInput(blob, contentType, filename)
```

The constructor takes these arguments:

|Argument|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`blob`|Blob|Contents of the file to be used for input|28.0|
|`contentType`|String|MIME type description of the content, such as `image/jpg`|28.0|
|`filename`|String|File name with the file extension, such as UserPhoto.jpg|28.0|

**See Also**  


-   [Post a Feed Element with a New File (Binary) Attachment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-binary.html)
-   [Post a Comment with a New File](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-comment-feed-element-3.html)
-   [ConnectApi.BatchInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-batch.md)

