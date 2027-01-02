---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ee4c84662795e98aae06a1598ef6aae3af9f4813e4875008a9fbd764b29423e
title: ConnectApi.RecordViewSection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-recordviewsection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordviewsection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53e4f0314c1284435f3b8376f57bdb0a64e1e591f71063288901483a3e023924
products:
  - Salesforce Platform
---

# ConnectApi.RecordViewSection

Section of record fields and values on a record detail.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`columnCount`|Integer|Number of columns to use to lay out the fields in a record section.|29.0|
|`columnOrder`|`ConnectApi.​RecordColumnOrder` Enum|Order of the fields to use in the `fields` property to lay out the fields in a record section.<ul><li>`LeftRight`—Fields are rendered from left to right.</li><li>`TopDown`—Fields are rendered from the top down.</li></ul>|29.0|
|`fields`|[`ConnectApi.​​Abstract​RecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstractrecordfield.md)|Fields and values for the record contained in this section.|29.0|
|`heading`|String|Localized label to display when rendering this section of fields.|29.0|
|`isCollapsible`|Boolean|Indicates whether the section can be collapsed to hide all the fields (`true`) or not (`false`).|29.0|

**See Also**  


-   [ConnectApi.RecordView](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-recordview.md)

