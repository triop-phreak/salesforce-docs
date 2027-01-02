---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7f30eb2d8a824f96d108ec50e625d423cc89d2e52cc358fbacd49f728e0533f
title: ConnectApi.ActivationTargetInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-activation-target.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-activation-target.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c50ecb3bcb6e4d2f9f9ea811be3bbea08d0dffaf8e4a78a961a2ba335346bc5
products:
  - Salesforce Platform
---

# ConnectApi.ActivationTargetInput

Input details for the activation target.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`connector`|[`ConnectApi.DataConnectorInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-data-connector.md)|Details about the connector for the activation target.|Required|60.0|
|`dataSpaceName`|String|Data space name for the activation target.|Required|60.0|
|`description`|String|Description of the activation target.|Required|60.0|
|`egressProperties`|[`ConnectApi.EgressPropertiesInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-egress-properties.md)|Egress properties for the activation target, which are applicable only for file-based activation targets.|Optional|60.0|
|`isCappingEnabled`|Boolean|Indicates whether communication capping is enabled for the activation target `(true)` or not `(false)`.|Required|60.0|
|`name`|String|Name of the activation target.|Required|60.0|
|`platformType`|[`DataConnectorType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidataconnectortype)|Data connector type of the activation target. <ul><li>`AmazonS3`</li><li>`AzureBlob`</li><li>`DataCloud`</li><li>`GoogleCloudStorage`</li><li>`SalesforceMarketingCloud`</li><li>`Sftp`</li></ul>|Required|60.0|

**See Also**  


-   [createActivationTarget(input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivationtarget-static-methods.md#createactivationtargetinput)
-   [updateActivationTarget(activationTargetId, input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivationtarget-static-methods.md#updateactivationtargetactivationtargetid-input)

