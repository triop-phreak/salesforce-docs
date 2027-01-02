---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4b8153828a228dad0db8ee9a517af6af4d82b9f86b32087755693ae1158869d
title: ConnectApi.LabeledRecordField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-labeledrecordfield.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-labeledrecordfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cd866dd61f6c25b4a6279a2f2d62652e240fcd3497fbc9862645fca8b64e536
products:
  - Salesforce Platform
---

# ConnectApi.LabeledRecordField

Record field containing a label and a text value.

This class is abstract.

Subclass of [ConnectApi.AbstractRecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstractrecordfield.md).

Superclass of:

-   [ConnectApi.CompoundRecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-compoundrecordfield.md)
-   [ConnectApi.CurrencyRecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-currencyrecordfield.md)
-   [ConnectApi.DateRecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-daterecordfield.md)
-   [ConnectApi.PercentRecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-percentrecordfield.md)
-   [ConnectApi.PicklistRecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-picklistrecordfield.md)
-   [ConnectApi.RecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)
-   [ConnectApi.ReferenceField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-referencerecordfield.md)
-   [ConnectApi.ReferenceWithDateRecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-referencewithdaterecordfield.md)

**important:** The composition of a feed can change between releases. Write your code to handle instances of unknown subclasses.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`label`|String|Localized string describing the record field.|29.0|
|`text`|String|Text value of the record field. All record fields have a text value. To ensure that all clients can consume new content, inspect the record field’s `type` property. If it isn’t recognized, render the text value as the default case.|29.0|

