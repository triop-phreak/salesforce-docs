---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a49ac7767ce402105fd9bc0e3b2fb10c65b6dd99e0b4fbae4fcbe8ab21b35b8b
title: ConnectApi.BundleCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-bundle-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-bundle-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93ed0e0fbdd6c9af6fecdd310276741f71c65855fd4b7ae959eaff1bbd5be7f2
products:
  - Salesforce Platform
---

# ConnectApi.BundleCapability

If a feed element has this capability, it has a container of feed elements called a *bundle*.

This class is abstract.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

Superclass of:

-   [ConnectApi.GenericBundleCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-generic-bundle-capability.md)
-   [ConnectApi.TrackedChangeBundleCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tracked-change-bundle-capability.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`bundleType`|[`ConnectApi.​BundleType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapibundletype)|Defines this feed element's bundle type. The bundle type determines what additional information appears in the bundle.|31.0|
|`page`|[`ConnectApi.​FeedElement​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-page.md)|A collection of feed elements.|31.0|
|`totalElements`|Integer|The total number of feed elements that this bundle aggregates.|31.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

