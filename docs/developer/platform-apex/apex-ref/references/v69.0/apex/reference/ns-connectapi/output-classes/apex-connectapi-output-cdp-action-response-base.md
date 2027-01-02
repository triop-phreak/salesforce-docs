---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ca9acc07ed125c508d6a58b0ee39b14673a19dfacaf0fe972df6c00820f169d
title: ConnectApi.CdpActionResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-action-response-base.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-action-response-base.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d39dde946d08873e9edabd1dd2079c5ad0646165cf548afaac319c54eeb7d2a
products:
  - Salesforce Platform
---

# ConnectApi.CdpActionResponse

Customer Data Platform action response.

This class is abstract.

Superclass of:

-   [ConnectApi.CdpCalculatedInsightStandardActionResponseRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-calculated-insight-action-run-response.md)
-   [ConnectApi.CdpSegmentActionOutput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-segment-action-output.md) in API version 59.0 and later.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-error.md)>|List of errors that resulted from the action.|57.0|
|`success`|Boolean|Indicates whether the call was successful (`true`) or not (`false`).|57.0|

