---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 439e95994546c7736d41a7a970faa0bddfe652e1efd4de69857f5075be04cc02
title: ConnectApi.FileAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-file-asset.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-file-asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb2bc14cb5c64c681d1f5593f6f03bcef7592384c394a26afd97608f21dfe5f9
products:
  - Salesforce Platform
---

# ConnectApi.FileAsset

An asset file.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`baseAssetUrl`|String|Base download URL of the asset.|45.0|
|`baseUnauthenticated​AssetUrl`|String|Base download URL of the asset for unauthenticated users if `isVisibleByExternalUsers` is `true`, otherwise `null`.|45.0|
|`id`|String|ID of the asset.|45.0|
|`isVisibleBy​ExternalUsers`|Boolean|Indicates whether unauthenticated users can see the asset file (`true`) or not (`false`).|45.0|
|`masterLabel`|String|Label of the asset.|45.0|
|`name`|String|Unique name of the asset.|45.0|
|`namespacePrefix`|String|Namespace prefix of the package containing the asset.|45.0|
|`type`|String|Type of asset.|45.0|

**See Also**  


-   [ConnectApi.Recommendation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-proposition.md)
-   [ConnectApi.NBANativeRecommendation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-n-b-a-proposition-recommendation.md)

