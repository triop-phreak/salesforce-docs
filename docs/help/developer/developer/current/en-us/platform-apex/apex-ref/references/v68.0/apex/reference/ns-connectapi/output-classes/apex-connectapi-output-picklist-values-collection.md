---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34c17e21d72fb92c9fa04ad10c74586a923b09c6c9f13f09fcfe84f55146302b
title: ConnectApi.PicklistValuesCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-picklist-values-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-picklist-values-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39d829bf597d1dc3034f9e1d719842a7269fbe2d5d3a03554e09f8e5278c9594
products:
  - Salesforce Platform
---

# ConnectApi.PicklistValuesCollection

Collection of picklist values for all the picklists of a record type.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`picklistField​Values`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [ConnectApi.​PicklistValues](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-picklist-values.md)>|A map of field names to picklist values. The map contains all the picklist values for all the picklists of a record type, including dependent picklists. If a field isn’t a picklist, it isn’t represented in the map.|66.0|

**See Also**  


-   [getPicklistValuesByRecordType(objectApiName, recordTypeId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recordui-static-methods.md#getpicklistvaluesbyrecordtypeobjectapiname-recordtypeid)

