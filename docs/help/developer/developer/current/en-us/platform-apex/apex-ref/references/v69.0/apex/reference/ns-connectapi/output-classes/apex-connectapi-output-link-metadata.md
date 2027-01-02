---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdc4bd961712ebb6370df6c7ba26d27efe95c085e549f60d583278a5cadda866
title: ConnectApi.LinkMetadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-link-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-link-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a64519fa1ac812da9eff11ad124d94e1899719bc2d237b6b28ae8f88291939db
products:
  - Salesforce Platform
---

# ConnectApi.LinkMetadata

Metadata for a link.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|Description of the link.|42.0|
|`frameSource`|String|HTML required to display the resource.|42.0|
|`height`|Integer|Height required to display the HTML.|42.0|
|`originalUrl`|String|Original URL that was used to request the metadata.|42.0|
|`providerUrl`|String|URL of the provider that the information is retrieved from.|42.0|
|`source`|[`ConnectApi.​LinkMetadataSource`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapilinkmetadatasource)|Source of the link metadata. Values are:<ul><li>`None`—Link metadata wasn’t retrieved.</li><li>`Sfdc`—Salesforce is the source.</li></ul>|42.0|
|`thumbnailUrl`|String|Thumbnail of the resource.|42.0|
|`title`|String|Title of the link.|42.0|
|`type`|[`ConnectApi.​LinkMetadataType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapilinkmetadatatype)|Type of link that the metadata represents. Values are:<ul><li>`Error`—Link metadata couldn’t be retrieved.</li><li>`Link`—Represents a link.</li><li>`None`—Link metadata wasn’t retrieved because the link isn’t an allowed domain.</li><li>`Photo`—Represents a photo.</li><li>`Rich`—Represents rich content, typically HTML content.</li><li>`Unknown`—Link metadata was retrieved, but the type is unknown.</li><li>`Video`—Represents a video.</li></ul>|42.0|
|`url`|String|URL of the image to display, if one is available.|42.0|
|`width`|Integer|Width required to display the HTML.|42.0|

**See Also**  


-   [ConnectApi.LinkMetadataCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-link-metadata-collection.md)

