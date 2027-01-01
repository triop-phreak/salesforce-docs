---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b2c528186e769f7e1cea31cba6fc4a268c460d3f606d41aa2fe289c73e76f492
title: ConnectApi.PicklistValue
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_picklist_value.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_picklist_value.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a66f449824426db85326f85dfe2179f0fe1b5629039ec674eca3bdc8be752eb
description: Picklist value.
---
# ConnectApi.PicklistValue

Picklist value.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| attributes | [ConnectApi.​AbstractPicklist​ValueAttributes](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_picklist_value_attributes.htm "Picklist value attributes.") | Picklist value attributes. | 66.0 |
| label | String | Displayable value of the picklist to use. | 66.0 |
| validFor | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<Integer> | If the picklist is a dependent picklist, the property contains a list of the controlling value indexes for which this value is valid. If the picklist is an independent picklist, the list is empty. | 66.0 |
| value | String | Value of the picklist to use. | 66.0 |

#### See Also

- [ConnectApi.PicklistValues](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_picklist_values.htm "Picklist values for a field, scoped to a record type. If a picklist is dependent, this response includes the values of its immediate controlling field and how they map to the picklist.")