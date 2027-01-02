---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6c54c90bbb0454e35fbb8c6ce3e4874a3a58df5da6abb234ad9a9f53a382c60
title: ConnectApi.FieldMetadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-field-metadat.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-field-metadat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87652dd1f9773279c311393969a4bc72c5c0123af3976c44c3cad20d615e3183
products:
  - Salesforce Platform
---

# ConnectApi.FieldMetadata

Search metadata for the field of an object.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`domain`|String|The object that the field is associated with.|63.0|
|`field`|String|Field path through the object.|63.0|
|`fieldApiName`|String|API name of the field.|63.0|
|`fieldType`|[`ConnectApi.​FieldType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifieldtype)|Field type. Values are:<ul><li>`Address`</li><li>`AnyType`</li><li>`Base64`</li><li>`Boolean`</li><li>`Combobox`</li><li>`ComplexValue`</li><li>`Currency`</li><li>`DataCategoryGroupReference`</li><li>`Date`</li><li>`DateTime`</li><li>`Double`</li><li>`Email`</li><li>`EncryptedString`</li><li>`ExtensionEntityLookup`</li><li>`ExternalLookup`</li><li>`FloatArray`</li><li>`Id`</li><li>`ImageUrl`</li><li>`IndirectLookup`</li><li>`Integer`</li><li>`Json`</li><li>`Location`</li><li>`Long`</li><li>`MultiPicklist`</li><li>`Percent`</li><li>`PersonName`</li><li>`Phone`</li><li>`Picklist`</li><li>`PlainTextArea`</li><li>`Reference`</li><li>`RichTextArea`</li><li>`Sobject`</li><li>`String`</li><li>`SwitchablePersonName`</li><li>`TextArea`</li><li>`Time`</li><li>`Url`</li></ul>|63.0|
|`filterable`|Boolean|Specifies whether the field is filterable (`true`) or not (`false`).|63.0|
|`highlightable`|Boolean|Specifies whether the field is highlightable (`true`) or not (`false`).|63.0|
|`label`|String|Label of the field.|63.0|
|`sortable`|Boolean|Specifies whether the field is sortable (`true`) or not (`false`).|63.0|

**See Also**  


-   [ConnectApi.ObjectMetadata](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-object-metadat.md)

