---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b38a20f148286a3a0be49ae60f7ee2762692bcc5b0ecf7fdd30cb9e7e83adbb4
title: ConnectApi.FlowApprovalProcess
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_flow_approval_process.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_approval_process.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac6a5375b95502d110daa346fdb8dde86bc0c6345e1131d39803b44b5e6f2991
description: Details about a flow approval process, its status, and available actions.
---
# ConnectApi.FlowApprovalProcess

Details about a flow approval process, its status, and available actions.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| approvalProcess​Name | String | The name of the flow approval process. | 66.0 |
| availableActions | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​FlowApproval​ProcessAction](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_approval_process_action.htm "Available actions for a flow approval process.")\> | Available actions for the flow approval process. | 66.0 |
| isApproval​InProgress | Boolean | Specifies whether one or more approval submissions are in progress (true) or not (false). | 66.0 |

#### See Also

- [ConnectApi.FlowApprovalProcessCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_approval_process_collection.htm "The results of requesting a flow approval status.")