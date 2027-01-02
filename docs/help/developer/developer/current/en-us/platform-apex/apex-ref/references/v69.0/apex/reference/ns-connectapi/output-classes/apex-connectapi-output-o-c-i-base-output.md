---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75fb2479d4fe0b4dcba5bab25f34d1ead3320e40e4dd2de7dd56fd9d1dde4922
title: ConnectApi.OCIBaseOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-base-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-base-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8d9dc584ae802b82bade385223eeea497ccdb5c52e52e56d7bd0e3a29cea6a2
products:
  - Salesforce Platform
---

# ConnectApi.OCIBaseOutputRepresentation

Base Omnichannel Inventory output class.

This class is abstract.

Superclass of:

-   [ConnectApi.OCIGetInventoryAvailabilityOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-get-inventory-availability-output.md)
-   [ConnectApi.OCIPublishLocationStructureOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-publish-location-structure-output.md)
-   [ConnectApi.OCIPublishLocationStructureStatusOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-publish-location-structure-status-output.md)
-   [ConnectApi.OCIUploadInventoryAvailabilityOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-upload-inventory-availability-output.md)
-   [ConnectApi.OCIUploadInventoryAvailabilityStatusOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-upload-inventory-availability-status-output.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Any errors that were returned.|51.0|
|`success`|Boolean|Indicates whether the request was successful.|51.0|

