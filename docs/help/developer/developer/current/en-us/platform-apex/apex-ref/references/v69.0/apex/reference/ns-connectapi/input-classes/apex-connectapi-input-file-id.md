---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d33532e1101ef88d5536ea2bc3f4f201e85b81c399eff2e264d5dff7878c81fd
title: ConnectApi.FileIdInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-file-id.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-file-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b757be73b71573a14be95cb9b306261e8a42d7a068547a1907815d071381d2f7
products:
  - Salesforce Platform
---

# ConnectApi.FileIdInput

Attach a file that has already been uploaded or remove a file from a feed element.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`id`|String|ID of a file that has already been uploaded.|Required|36.0|
|`operationType`|[`ConnectApi.​OperationType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapioperationtype)|Operation to carry out on the file. Values are:<ul><li>`Add`—Adds the file to the feed element.</li><li>`Remove`—Removes the file from the feed element.</li></ul><br/>`Remove` operations are processed before `Add` operations. Adding content that is already added and removing content that is already removed result in no operation.|Optional<br/>If not specified, defaults to `Add`.|36.0|

**See Also**  


-   [ConnectApi.FilesCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-multiple-content-capability.md)

