---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb48928af920dd13a109dd73f3081876a777535a296cae8652ba9a0e2f2a3b0b
title: ConnectApi.ActivationTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-activation-target.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-target.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 428cdc744dbca479967379c0152084d024585f17814659b23eaee6ad0e195655
products:
  - Salesforce Platform
---

# ConnectApi.ActivationTarget

Represents an activation target.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`connector`|[`ConnectApi.DataConnector`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-connector.md)|Details about the connector that is used for the activation target.|60.0|
|`dataSpace`|String|Data space name for the activation target.|60.0|
|`description`|String|Description of the activation target.|60.0|
|`egressProperties`|[`ConnectApi.EgressPropertiesRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-egress-properties.md)|Egress properties for the activation target, which are applicable only for file-based activation targets.|60.0|
|`historyAudienceDmoApiName`|String|API name for the history audience DMO.|60.0|
|`historyAudienceDmoLabel`|String|Name of the history audience DMO.|60.0|
|`isCappingEnabled`|Boolean|Indicates whether communication capping is enabled for the activation `(true)` or not `(false)`.|60.0|
|`isEnabled`|Boolean|Indicates whether the activation target is enabled `(true)` or not `(false)`.|60.0|
|`latestAudienceDmoApiName`|String|API name for the latest audience DMO.|62.0|
|`latestAudienceDmoLabel`|String|Name of the latest audience DMO.|62.0|
|`organizationId`|String|Organization ID of the activation target.|60.0|
|`platformName`|String|Platform name for the activation target.|60.0|
|`platformPrivacyType`|String|Platform privacy type for the activation target. Derived from Activation Platform.|60.0|
|`platformType`|[`DataConnectorType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidataconnectortype)|Data connector type of the activation target.<ul><li>`AmazonS3`</li><li>`AzureBlob`</li><li>`DataCloud`</li><li>`GoogleCloudStorage`</li><li>`SalesforceMarketingCloud`</li><li>`Sftp`</li></ul>|60.0|
|`status`|[`ActivationTargetStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactivationtargetstatus)|Status of the activation target.<ul><li>`Active`</li><li>`Processing`</li><li>`Error`</li><li>`Inactive`</li></ul>|60.0|

**See Also**  


-   [createActivationTarget(input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivationtarget-static-methods.md#createactivationtargetinput)
-   [getActivationTarget(activationTargetId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivationtarget-static-methods.md#getactivationtargetactivationtargetid)
-   [updateActivationTarget(activationTargetId, input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivationtarget-static-methods.md#updateactivationtargetactivationtargetid-input)

