---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad25fe26c8afe19cbf6edca4ac49f94994c87f5f1ec02f5029c079fca085547d
title: ConnectApi.ComplexSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-complex-msg-seg.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-complex-msg-seg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 574bba2884ee47fac1590325d025b68c5929b80fa070c9337c39aeed48827a96
products:
  - Salesforce Platform
---

# ConnectApi.ComplexSegment

Complex segments of field changes.

This class is abstract.

Subclass of [`ConnectApi.MessageSegment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md#connectapimessagesegment).

Superclass of [`ConnectApi.FieldChangeSegment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fieldchgmsgseg.md#connectapifieldchangesegment).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`segments`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.MessageSegment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md#connectapimessagesegment)>|List of message segments.|28.0|

