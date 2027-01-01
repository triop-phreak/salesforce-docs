---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ecb810c4bd5c6f4cd9425451bf251cf8a77e2be7bb2d0a849291aa16d23f22c7
title: RecordFilterCriteriaFamily Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_RecordFilterCriteriaFamily_static_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_RecordFilterCriteriaFamily_static_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3882948c160be275fd21c1668724f85df9b2d2420b5b79ba59e731a0af35d88e
description: Filter records on recordset filter criteria.These methods are for RecordFilterCriteriaFamily. All methods are static.Filter records on recordset filter criteria.
---
# RecordFilterCriteriaFamily Class

Filter records on recordset filter criteria.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm "The ConnectApi namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.")

## RecordFilterCriteriaFamily Methods

These methods are for RecordFilterCriteriaFamily. All methods are static.

- **[evaluateRecordsetFilterCriteria(recordsetFilterCriteriaInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_RecordFilterCriteriaFamily_static_methods.htm#apex_ConnectAPI_RecordFilterCriteriaFamily_evaluateRecordsetFilterCriteria_1)**  
    Filter records on recordset filter criteria.

### evaluateRecordsetFilterCriteria(recordsetFilterCriteriaInput)

Filter records on recordset filter criteria.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.RecordsetFilterCriteriaCollection evaluateRecordsetFilterCriteria(ConnectApi.RecordsetFilterCriteriaInput recordsetFilterCriteriaInput)

#### Parameters

recordsetFilterCriteriaInput

Type: [ConnectApi.RecordsetFilterCriteriaInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_recordset_filter_criteria.htm "A set of recordset filter criteria applied to records, such as service appointment records.")

ConnectApi.RecordsetFilterCriteriaInput object providing a set of recordset filter criteria and records.

#### Return Value

Type: [ConnectApi.RecordsetFilterCriteriaCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordset_filter_criteria_collection.htm "List of the recordset filters and records.")

#### Usage

Field service must be enabled.