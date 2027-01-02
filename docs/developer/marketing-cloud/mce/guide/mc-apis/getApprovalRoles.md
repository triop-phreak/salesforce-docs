---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b936ddaa6d5156651b2693b05be93d8603333db93e12f9f279b5536f616d599b
title: GET /hub/v1/approvals-v2/{id}/roles
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getApprovalRoles.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_approvals/getApprovalRoles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e89df4ee295498bef2b8446133fd838f16ad6b6f54c7e0641c9793fdd77af7fe
products:
  - Marketing Cloud Engagement
---
# GET /hub/v1/approvals-v2/{id}/roles

## Overview

Retrieves a list of roles for a given approval item as well as the users assigned to those roles.

## URL Parameters

| Name | Type   |          | Description      |
| ---- | ------ | -------- | ---------------- |
| id   | string | Required | Approval item ID |

## Responses

| Status  | Name                             | Type   | Description                                                                                             |
| ------- | -------------------------------- | ------ | ------------------------------------------------------------------------------------------------------- |
| **200** | &nbsp;                           | &nbsp; | **Response includes details about the roles, and users assigned to those roles, for an approval item.** |
| &nbsp;  | workflowRoleInstanceId           | string | ID of workflowRoleInstance record                                                                       |
| &nbsp;  | workflowRoleDefinitionId         | string | ID of WorkflowRoleDefinition record                                                                     |
| &nbsp;  | RoleId                           | string | Unique ID of the role                                                                                   |
| &nbsp;  | key                              | string | Unique key for the role                                                                                 |
| &nbsp;  | users                            | array  | List of users for a specific role                                                                       |
| &nbsp;  | users.workflowRoleInstanceUserId | string | ID of the workflowRoleInstanceUser record                                                               |
| &nbsp;  | users.workflowItemId             | string | ID of the workflow item                                                                                 |
| &nbsp;  | users.workflowRoleInstanceId     | string | ID of the workflowRoleInstance record                                                                   |
| &nbsp;  | users.userId                     | string | ID of the user                                                                                          |
| &nbsp;  | users.userName                   | string | Name of the user                                                                                        |
| &nbsp;  | users.memberId                   | string | Member ID (MID)                                                                                         |
| &nbsp;  | users.enterpriseId               | string | Enterprise ID (EID)                                                                                     |
| &nbsp;  | users.isActive                   | string | Indicates if user is active                                                                             |
