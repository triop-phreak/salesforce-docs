---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb54b37d16e14e5a99e25d7882f2919cd18ad7ed1c84d52366df12f39e26f703
title: ConnectApi.TrackedChangeBundleCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-tracked-change-bundle-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tracked-change-bundle-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc067d59949a88d99fadd13348b83809e7879848c449624458cf6bf5ed922ea2
products:
  - Salesforce Platform
---

# ConnectApi.TrackedChangeBundleCapability

If a feed element has this capability, it has a group of other feed elements aggregated into one feed element called a *bundle*. This type of bundle aggregates feed tracked changes.

Subclass of [ConnectApi.BundleCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-bundle-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`changes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​TrackedChangeItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-trackedchangeitem.md)>|Collection of feed tracked changes.|31.0|

