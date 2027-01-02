---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4d7d1bd2ff411c5ee2a3fd5360e773771a00a51bf78efaab14078bf29c9e7c3
title: ConnectApi.DataSpaceInfoRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-data-space-info.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-space-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 602925eff616c93e8bb0047aff4745b435273abfa25ca975c21f93df1374f300
products:
  - Salesforce Platform
---

# ConnectApi.DataSpaceInfoRepresentation

Represents a data space.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|Description of the data space.|62.0|
|`prefix`|String|Prefix of the data space.|62.0|
|`status`|[` DataSpaceStatusEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidataspacestatusenum)|Status of the data space. <ul><li>`Active`—The data space is active.</li><li>`Error`—The data space has an error.</li><li>`Processing`—The data space is being processed.</li></ul>|62.0|

**See Also**  


-   [getDataSpace(idOrName)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpdataspace-static-methods.md#getdataspaceidorname)

