---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2e1927c5deb8f64773bec9d9f8b5c57c6d05afd4b9dff73dc339c6b6cc10aa9
title: ConnectApi.DmoFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-dmo-filter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dmo-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ba0ccf4ad179d86c8efd99ce73725abf15b0995ada8ee0957dd1b65de181609
products:
  - Salesforce Platform
---

# ConnectApi.DmoFilter

Represents a DMO filter output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`entityFilter`|[`ConnectApi.BaseComparison`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-comparison.md)|Filter for the entity.|60.0|
|`entityFilterType`|String|Type of DMO filter.|60.0|
|`entityName`|String|Entity name of the DMO filter.|60.0|
|`filterLimit`|[`ConnectApi.DmoFilterLimit`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dmo-filter-limit.md)|Limit for the DMO filter.|60.0|
|`inheritedFilter`|[`ConnectApi.BaseComparison`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-comparison.md)|Inherited filter.|60.0|
|`inheritedFilterType`|String|Type of inherited filter.|60.0|
|`pathFromActivateOnToContainer`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​QueryPathConfigList`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-path-config-list.md)>|Path from the activation to the container.|60.0|
|`pathFromContainerToEntity`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​QueryPathConfigList`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-path-config-list.md)>|Path from the container to the entity.|60.0|

