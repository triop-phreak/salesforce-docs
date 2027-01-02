---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcc42e77979fa364f1738495af810f57c2c29a37fbcfd8e39250162c7e718c68
title: ConnectApi.AbstractRecordField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstractrecordfield.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstractrecordfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f7dd2e76536c630d4a957150875100e1202bf27f4b310f8afeabf054f31d3ab
products:
  - Salesforce Platform
---

# ConnectApi.AbstractRecordField

A field on a record.

This class is abstract.

Superclass of:

-   [ConnectApi.BlankRecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-blankrecordfield.md)
-   [ConnectApi.LabeledRecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-labeledrecordfield.md)

Message segments in a feed item are typed as `ConnectApi.MessageSegment`. Feed item capabilities are typed as `ConnectApi.FeedItemCapability`. Record fields are typed as `ConnectApi.AbstractRecordField`. These classes are all abstract and have several concrete subclasses. At runtime you can use `instanceof` to check the concrete types of these objects and then safely proceed with the corresponding downcast. When you downcast, you must have a default case that handles unknown subclasses.

**important:** The composition of a feed can change between releases. Write your code to handle instances of unknown subclasses.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`type`|String|Type of the field. One of these values:<ul><li>`Address`</li><li>`Blank`</li><li>`Boolean`</li><li>`Compound`</li><li>`CreatedBy`</li><li>`Date`</li><li>`DateTime`</li><li>`Email`</li><li>`LastModifiedBy`</li><li>`Location`</li><li>`Name`</li><li>`Number`</li><li>`Percent`</li><li>`Phone`</li><li>`Picklist`</li><li>`Reference`</li><li>`Text`</li><li>`Time`</li></ul>|29.0|

**See Also**  


-   [ConnectApi.RecordViewSection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-recordviewsection.md)

