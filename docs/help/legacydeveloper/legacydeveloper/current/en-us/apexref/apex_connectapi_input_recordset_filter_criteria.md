---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 043dd8a044c6910d6d18bc6f5430da25dcb0cdd1fc6705a722f5a6c5ba25eb5a
title: ConnectApi.RecordsetFilterCriteriaInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_recordset_filter_criteria.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_recordset_filter_criteria.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: db29866bbcc3b8c7c4296f8b9925090e475ead7121d0da445bbcd2139c6c3414
description: A set of recordset filter criteria applied to records, such as service appointment records.
---
# ConnectApi.RecordsetFilterCriteriaInput

A set of recordset filter criteria applied to records, such as service appointment records.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| criteriaIds | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | Recordset filter criteria IDs. | Required | 53.0 |
| enforceSharing | Boolean | Determines whether record sharing checks are enforced (true) or not (false) during the execution of this call. | Optional | 53.0 |
| filteredObjectName | String | Object that the filter is applied to. | Required | 53.0 |
| recordIds | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | List of record IDs of the filtered object. | Required | 53.0 |

#### See Also

- [evaluateRecordsetFilterCriteria(recordsetFilterCriteriaInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_RecordFilterCriteriaFamily_static_methods.htm#apex_ConnectAPI_RecordFilterCriteriaFamily_evaluateRecordsetFilterCriteria_1 "Filter records on recordset filter criteria.")