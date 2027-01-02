---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ee14754b6d68d33315d8abb121850491eb51e11eed7514dfb811db0403c61fc
title: ConnectApi.RecordSnapshotCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-record-snapshot-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-record-snapshot-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b5ba25d1ac888fa91f8754a27f861a5de282939d815b844febd064ed6fe749d
products:
  - Salesforce Platform
---

# ConnectApi.RecordSnapshotCapability

If a feed element has this capability, it contains all the snapshotted fields of a record for a single create record event.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`recordView`|[`ConnectApi.​RecordView`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordview.md#connectapirecordview)|A record representation that includes metadata and data so you can display the record easily.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

