---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6544340dd30b499e53d3f4e1aad2556fab6944959b8e5bb42b0cb4acca69af7
title: ConnectApi.RecordsetFilterCriteriaInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-recordset-filter-criteria.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-recordset-filter-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7daaa0157bbbc9fac06b19428a7e4dd6271b37ace3965bf8a96b1038e18442d2
products:
  - Salesforce Platform
---

# ConnectApi.RecordsetFilterCriteriaInput

A set of recordset filter criteria applied to records, such as service appointment records.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`criteriaIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Recordset filter criteria IDs.|Required|53.0|
|`enforceSharing`|Boolean|Determines whether record sharing checks are enforced (`true`) or not (`false`) during the execution of this call.|Optional|53.0|
|`filteredObjectName`|String|Object that the filter is applied to.|Required|53.0|
|`recordIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of record IDs of the filtered object.|Required|53.0|

**See Also**  


-   [evaluateRecordsetFilterCriteria(recordsetFilterCriteriaInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recordfiltercriteriafamily-static-methods.md#evaluaterecordsetfiltercriteriarecordsetfiltercriteriainput)

