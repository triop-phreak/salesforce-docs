---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b9dd7d4a97e76298bfb7911165697d75009e7fa843d7bcf40712bfe5725cc1bc
title: ConnectApi.PicklistValuesCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_picklist_values_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_picklist_values_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a57e44d5bf8fba5e4a531e80b329b098f2001af68342605773951492f1e9ce1
description: Collection of picklist values for all the picklists of a record type.
---
# ConnectApi.PicklistValuesCollection

Collection of picklist values for all the picklists of a record type.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| picklistField​Values | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​PicklistValues](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_picklist_values.htm "Picklist values for a field, scoped to a record type. If a picklist is dependent, this response includes the values of its immediate controlling field and how they map to the picklist.")\> | A map of field names to picklist values. The map contains all the picklist values for all the picklists of a record type, including dependent picklists. If a field isn’t a picklist, it isn’t represented in the map. | 66.0 |

#### See Also

- [getPicklistValuesByRecordType(objectApiName, recordTypeId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_RecordUi_static_methods.htm#apex_ConnectAPI_RecordUi_getPicklistValuesByRecordType_1 "Get the values for all the picklist fields of a specific record type.")