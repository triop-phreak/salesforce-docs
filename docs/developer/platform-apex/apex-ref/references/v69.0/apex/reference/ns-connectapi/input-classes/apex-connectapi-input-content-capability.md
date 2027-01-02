---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42dc1082fba2d09cbea4fb92236b102c064e00466712f7863b6e3fb361a00a95
title: ConnectApi.ContentCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-content-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-content-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: effa1c95328a19c8afe41f8eafab6ebc85c07e5681b05845ee1823055d437b3e
products:
  - Salesforce Platform
---

# ConnectApi.ContentCapabilityInput

Attach or update a file on a comment. Use this class to attach a new file or update a file that has already been uploaded to Salesforce.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capability.md#connectapifeedelementcapabilityinput).

To attach or remove files from a feed post (instead of a comment) in version 36.0 and later, use [ConnectApi.FilesCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-multiple-content-capability.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`content​DocumentId`|String|ID of the existing content.|Required for existing content|32.0|
|`description`|String|Description of the file to be uploaded.|Optional|32.0|
|`sharingOption`|[`ConnectApi.​FileSharing​Option`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilesharingoption)|Sharing option of the file. Values are:<ul><li>`Allowed`—Resharing of the file is allowed.</li><li>`Restricted`—Resharing of the file is restricted.</li></ul>|Optional|35.0|
|`title`|String|Title of the file. This value is used as the file name for new content. For example, if the title is My Title, and the file is a .txt file, the file name is My Title.txt.|Required for new content|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md)

