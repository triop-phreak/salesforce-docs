---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a184145866562bb19a82a0d2b940e34a5a36ed6592439d54a5f651421f6ed0e5
title: ConnectApi.ActivationCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_activation_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_activation_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7691daed018ec0cf287f68feeb5b265dd204c77d1a7bdac2d602759d264c7a14
description: Represents a collection of activations.
---
# ConnectApi.ActivationCollection

Represents a collection of activations.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| activations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ActivationRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_activation.htm "Represents an activation output.")\> | List of activations. | 60.0 |
| batchSize | Integer | Number of results returned. If unspecified, the default value is 20. | 60.0 |
| offset | Integer | Number of records to skip for the next request. | 60.0 |
| orderByExpression | String | Sort order for the result set. | 60.0 |

#### See Also

- [getActivations()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpActivation_static_methods.htm#apex_ConnectAPI_CdpActivation_getActivations_1 "Get activations.")
- [getActivationsPaginated(batchSize, offset, orderBy, filters)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpActivation_static_methods.htm#apex_ConnectAPI_CdpActivation_getActivationsPaginated_1 "Get a paginated list of activations.")