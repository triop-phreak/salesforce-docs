---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48c191c21e0a70e1f186fd5f368fb619d160455d45032d2a868a1140fd871314
title: ConnectApi.CompoundRecordField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-compoundrecordfield.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-compoundrecordfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1eb33cd1bca3186e0250d5c4aeee5cbf6e3fe01c89f52dd98aa40a01f643aee1
products:
  - Salesforce Platform
---

# ConnectApi.CompoundRecordField

Record field that is a composite of subfields.

Subclass of [`ConnectApi.LabeledRecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-labeledrecordfield.md#connectapilabeledrecordfield).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`fields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.AbstractRecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstractrecordfield.md#connectapiabstractrecordfield)>|Collection of subfields that make up the compound field.|29.0|

