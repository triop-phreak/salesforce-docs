---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4e8ea4169fc973ac961fdb43e6cb2fd6e8ca8f8ba9eb4a831226d2054489918e
title: ConnectApi.FlowApprovalProcessCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_flow_approval_process_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_approval_process_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ca489b8886435590c6e06e41bc0a264c763ee58e9d85bc3ef775ede5c4112d0
description: The results of requesting a flow approval status.
---
# ConnectApi.FlowApprovalProcessCollection

The results of requesting a flow approval status.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| flowApproval​Processes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<ConnectApi.​FlowApproval​Process\> | A list of flow approval processes retrieved with the specified process names and related record ID. | 66.0 |
| relatedRecordId | String | The ID of the related record associated with the approval submission. | 66.0 |

#### See Also

- [getFlowApprovalProcessWithStatus(relatedRecordId, processNames)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_FlowApprovalProcesses_static_methods.htm#apex_ConnectAPI_FlowApprovalProcesses_getFlowApprovalProcessWithStatus_1 "Get the status and available actions for flow approval processes.")