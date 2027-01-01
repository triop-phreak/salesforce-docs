---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f751fff8ed49b70ab25d97bcb58c7a0e5ce346b54fc192c3001018fbba5a4261
title: ConnectApi.FlowApprovalProcessAction
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_flow_approval_process_action.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_approval_process_action.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad7f7786f8d9345a2df211137ada86832e0beacfd9a8b56931d05d84916ab287
description: Available actions for a flow approval process.
---
# ConnectApi.FlowApprovalProcessAction

Available actions for a flow approval process.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| actionLabel | String | The label of an available action. | 66.0 |
| actionName | String | The name of an available action. | 66.0 |
| inProgressApproval​SubmissionIds | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | List of in-progress approval submission IDs. | 66.0 |
| url | String | The URL of an available action. | 66.0 |

#### See Also

- [ConnectApi.FlowApprovalProcess](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_flow_approval_process.htm "Details about a flow approval process, its status, and available actions.")