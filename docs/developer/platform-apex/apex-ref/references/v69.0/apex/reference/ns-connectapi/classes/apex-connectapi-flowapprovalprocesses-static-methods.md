---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2ad59553b8b7c6104a05cf303fd7d30e0516cd180f40fa9278750b28aabab0a
title: FlowApprovalProcesses Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-flowapprovalprocesses-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-flowapprovalprocesses-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52dedfdf75092d5d4b0a91926934fdb915bfdef9908b373263455d47ab7022f3
products:
  - Salesforce Platform
---

# FlowApprovalProcesses Class

Get the status and available actions for flow approval processes.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## FlowApprovalProcesses Methods

These methods are for `FlowApprovalProcesses`. All methods are static.

-   **[getFlowApprovalProcessWithStatus(relatedRecordId, processNames)](#getflowapprovalprocesswithstatusrelatedrecordid-processnames)**  


    Get the status and available actions for flow approval processes.


### `getFlowApprovalProcessWithStatus(relatedRecordId, processNames)`

Get the status and available actions for flow approval processes.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FlowApprovalProcessCollection getFlowApprovalProcessWithStatus(String relatedRecordId, List<String> processNames)`



#### Parameters

- _relatedRecordId_

    - : Type: String

      The ID of the related record associated with the approval submission.

- _processNames_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      A list of flow approval process names.

#### Return Value

Type: [`ConnectApi.FlowApprovalProcessCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-flow-approval-process-collection.md)

