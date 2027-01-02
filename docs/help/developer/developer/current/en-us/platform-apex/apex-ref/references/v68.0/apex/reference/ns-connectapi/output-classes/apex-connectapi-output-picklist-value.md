---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcea41bfbad503a10ab017d642f0abb7b66654530576709e008c175d8eece0bf
title: ConnectApi.PicklistValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-picklist-value.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-picklist-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 385033b8421560f030dea18143f50fcb597686ae62d0e63e55cfc5e5e5daf16e
products:
  - Salesforce Platform
---

# ConnectApi.PicklistValue

Picklist value.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributes`|[`ConnectApi.​AbstractPicklist​ValueAttributes`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-picklist-value-attributes.md)|Picklist value attributes.|66.0|
|`label`|String|Displayable value of the picklist to use.|66.0|
|`validFor`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<Integer>|If the picklist is a dependent picklist, the property contains a list of the controlling value indexes for which this value is valid. If the picklist is an independent picklist, the list is empty.|66.0|
|`value`|String|Value of the picklist to use.|66.0|

**See Also**  


-   [ConnectApi.PicklistValues](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-picklist-values.md)

