---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8860767637b554be1ad39f69dfd3ddddf1d1fffa6b17dbef7e0882bb6e402d4
title: ConnectApi.RecordView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-recordview.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e367472a6d1f462804fc5ab931968b4c44e06680b0950bf5e2c4d4e619e482f0
products:
  - Salesforce Platform
---

# ConnectApi.RecordView

A view of any record in the org, including a custom object record. This object is used if a specialized object, such as User or ChatterGroup, isn’t available for the record type.

Subclass of [ConnectApi.AbstractRecordView](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstractrecordview.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`sections`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.RecordViewSection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordviewsection.md#connectapirecordviewsection)>|List of record view sections.|29.0|

**See Also**  


-   [ConnectApi.RecordSnapshotCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-record-snapshot-capability.md)

