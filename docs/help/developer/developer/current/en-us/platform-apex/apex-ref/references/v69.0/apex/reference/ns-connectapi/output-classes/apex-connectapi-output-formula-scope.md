---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9009e998e68badc33a32f6dec43c9cc49029d36b6ff649a1aefe8ddb08b3744
title: ConnectApi.FormulaScope
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-formula-scope.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-formula-scope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a82f8e093b9eaf21fa29763271a88b9c7b62986ede0ed8428c5fe0300498f6d4
products:
  - Salesforce Platform
---

# ConnectApi.FormulaScope

Formula scope for a target.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contextValues`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Map of context values for the scope. In version 52.0 and later, use the `contextValuesMap` property.|50.0–51.0|
|`contextValuesMap`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, Object>|Map of context values for the scope.|52.0|
|`fields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of fields of the scope.|50.0|
|`formula`|String|Formula of the scope.|50.0|

**See Also**  


-   [ConnectApi.Target](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-target.md)

