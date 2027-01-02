---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8adb3d8a75d125335fe56a189405d6337f20bea37844adf1346a1d11d7ed611d
title: ConnectApi.InsuranceBulkCensusMgmtInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-bulk-census-mgmt.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-bulk-census-mgmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e12cc4c0ca506723ca4db8c8b862ba3f467ab84bf06297c113d15ff44e043ca
products:
  - Insurance
---

# ConnectApi.InsuranceBulkCensusMgmtInputRepresentation

Input representation for managing employee census data in bulk.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`batchSize`|Integer|Number of records to process in each batch.|Optional|65.0|
|`contentDocumentId`|String|ID of the content document (CSV file) that contains the census data.|Required|65.0|
|`contentDocumentVersionId`|String|ID of the specific version of the content document.|Optional|65.0|
|`csvColumnMapping`|[Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm)\<String, String>|Map where the key is the CSV column header and the value is the API name of the corresponding field in the GroupCensusMember object.|Required|65.0|
|`duplicateDetectionFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|List of field API names that are used to generate a unique key for identifying duplicate members.|Optional|65.0|
|`shouldExecuteConfigurationRule`|Boolean|Indicates whether to execute the configuration rules after processing the data (`true`) or not (`false`).<br/>The default value is `False`. This property is applicable only for the census management enrollment API.|Optional|65.0|

