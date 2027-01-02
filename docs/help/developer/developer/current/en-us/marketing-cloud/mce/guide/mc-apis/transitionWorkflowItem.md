---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d503b68782390e03c9a6b65466753a0ae88a678e46a7b2ac5c50b7f222b0f1e
title: POST /hub/v1/workflowitems/{workflowItemid}/transitions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/transitionWorkflowItem.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_workflowteams/transitionWorkflowItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e552dba864b77f5f009ccf999e7381f5538c1648b3010abb3c33d5c5aa34f969
products:
  - Marketing Cloud Engagement
---
# POST /hub/v1/workflowitems/{workflowItemid}/transitions

## Overview

Transitions the workflow item associated to an approval item from one state to another. For example, a workflow item in Draft state moves to Submitted via the Submit transition.

## URL Parameters

| Name               | Type   |            | Description             |
| ------------------ | ------ | ---------- | ----------------------- |
| **workflowItemId** | string | `Required` | Id of the workflow item |

## JSON Parameters

| Name                       | Type   |            | Description                                                                                                          |
| -------------------------- | ------ | ---------- | -------------------------------------------------------------------------------------------------------------------- |
| **transitionid**           | string | `Required` | Id for the transition                                                                                                |
| **overrideNotificationId** | string |            | An override notification of 9 sends workflow notifications upon transition. Currently, the only possible value is 9. |

## Responses

| Status  | Name      | Type   | Description                                        |
| ------- | --------- | ------ | -------------------------------------------------- |
| **400** | &nbsp;    | &nbsp; | **400 Bad Request**                                |
| &nbsp;  | message   | string | WorkflowItemId must be a number greater than zero. |
| &nbsp;  | errorcode | string | Error code for the exception (10003)               |
