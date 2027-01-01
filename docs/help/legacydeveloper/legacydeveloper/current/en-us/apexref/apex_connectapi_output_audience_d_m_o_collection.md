---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b2349260fd0bf33b62db290554b35e4f84eb8a358d0059a82b19d9d275380d20
title: ConnectApi.AudienceDMOCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_audience_d_m_o_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience_d_m_o_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56360281dc0fec239979bf05803651f91c0811a8df31fec769266cfc5a33f44e
description: Represents a collection of Audience Data Model Object (DMO) records.
---
# ConnectApi.AudienceDMOCollection

Represents a collection of Audience Data Model Object (DMO) records.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| batchSize | Integer | Batch size | 60.0 |
| data | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ActivationData](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_activation_data.htm "Represents the activation data for an Audience Data Model Object (DMO).")\> | List of Audience DMO records. | 60.0 |
| offset | Integer | Start offset of the next batch. | 60.0 |

#### See Also

- [getActivationData(activationId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpAudienceDMO_static_methods.htm#apex_ConnectAPI_CdpAudienceDMO_getActivationData_1 "Get a list of all activation records from Audience Data Model Objects (DMOs).")