---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a5cc0cd64737ceff157efbca820c07165b54351a1a02b6d4931e32a357f7235
title: ConnectApi.ComplexSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-complex-msg-seg.md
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

