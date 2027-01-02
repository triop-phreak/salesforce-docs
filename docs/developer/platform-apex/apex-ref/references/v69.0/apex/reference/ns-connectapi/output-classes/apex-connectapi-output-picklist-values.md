---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7cf94f7dac6977c2b0c5f5a93778dd5cbf806018fdab3a598a43bfcd1ac3c72
title: ConnectApi.PicklistValues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-picklist-values.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-picklist-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e72eebb76ed3e127d4aabc919891e1366e4ae3e348cd104c0d31388855f6603
products:
  - Salesforce Platform
---

# ConnectApi.PicklistValues

Picklist values for a field, scoped to a record type. If a picklist is dependent, this response includes the values of its immediate controlling field and how they map to the picklist.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`controllerValues`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, Integer>|If the picklist is dependent, this property is a map of its immediate controlling field’s picklist values to their indexes.<ul><li>If the controlling field is a picklist, the string is the picklist value and the integer is the value’s index.</li><li>If the controlling field is a checkbox, the values in the map are `"false": 0` and `"true": 1`.</li></ul>If the picklist is independent, the map is empty.|66.0|
|`defaultValue`|[`ConnectApi.​PicklistValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-picklist-value.md)|Default value for the picklist, or `null` if there isn’t one.|66.0|
|`url`|String|User Interface API resource that represents this payload.|66.0|
|`values`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​PicklistValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-picklist-value.md)>|List of values for this object, record type, field combination.|66.0|

**See Also**  


-   [ConnectApi.PicklistValuesCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-picklist-values-collection.md)

