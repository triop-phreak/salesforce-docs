---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c43cb18e51c78c17de6f5a0f383ce0018140cda4453d8c8cd60fa833b5816561
title: ConnectApi.ActivationTargetCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_activation_target_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_activation_target_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fadb67065ede93666c1fe33e64419de0c9a936d21e81235c31c5e7f89e00d6e5
description: Represents a collection of activation targets.
---
# ConnectApi.ActivationTargetCollection

Represents a collection of activation targets.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| activationTargets | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ActivationTarget](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_activation_target.htm "Represents an activation target.")\> | List of activation targets. | 60.0 |
| batchSize | Integer | Number of results returned. Values are from 1 through 200. | 60.0 |
| offset | Integer | Start offset of the next batch of results. | 60.0 |
| orderByExpression | String | Expression that determines the order of the results. | 60.0 |

#### See Also

- [getActivationTargets()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpActivationTarget_static_methods.htm#apex_ConnectAPI_CdpActivationTarget_getActivationTargets_1 "Get a list of activation targets.")
- [getActivationTargetsPaginated(batchSize, offset, orderBy, filters)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpActivationTarget_static_methods.htm#apex_ConnectAPI_CdpActivationTarget_getActivationTargetsPaginated_2 "Get a paginated list of activation targets.")