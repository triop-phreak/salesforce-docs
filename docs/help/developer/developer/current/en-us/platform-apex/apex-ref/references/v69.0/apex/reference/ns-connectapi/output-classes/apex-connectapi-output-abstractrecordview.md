---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fdb77ba444bd677282519945157ad6af02dd90c9ba51cf737e32cc98e4253dd
title: ConnectApi.AbstractRecordView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstractrecordview.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstractrecordview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33b9c2fa76c6c147c48c5c1413aefc74bcf1c8dfd75a0f381f33f4e81198c4af
products:
  - Salesforce Platform
---

# ConnectApi.AbstractRecordView

A view of any record in the org, including a custom object record. This object is used if a specialized object, such as User or ChatterGroup, isn’t available for the record type.

This class is abstract.

Subclass of [ConnectApi.ActorWithId](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actorwithidoutput.md).

Superclass of:

-   [ConnectApi.RecordSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-rec-sum.md)
-   [ConnectApi.RecordView](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordview.md)

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`name`|String|The localized name of the record.|29.0|

