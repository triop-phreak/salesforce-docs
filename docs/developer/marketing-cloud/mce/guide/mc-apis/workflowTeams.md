---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95415f2a539a15109b440489ca0d33f11a2413a1e368a90caf6a1d46bf38b289
title: GET /hub/v1/workflowteams/{objecttype}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/workflowTeams.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_workflowteams/workflowTeams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c48c85a6f6eeffed5751d8d3ab8cbadff8d3b63614914562aff74f5c0a77903d
products:
  - Marketing Cloud Engagement
---
# GET /hub/v1/workflowteams/{objecttype}

## Overview

Retrieves a list of active workflow teams. Depending on the query string parameters, the result includes one or both filtered results: role user information for each workflow item or workflow items to which the current user is assigned.

## URL Parameters

| Name       | Type   |          | Description                                                                                        |
| ---------- | ------ | -------- | -------------------------------------------------------------------------------------------------- |
| objecttype | string | Required | Specify the workflow object type to retrieve or use (@all to retrieve all workflow object types.   |
| assignee   | string |          | If assignee=@current, this resource retrieves workflow teams that the current user is assigned to. |
| extra      | string |          | If extra=roleusers, then each item in the response includes role user information as a collection. |

## Responses

| Status  | Name                               | Type   | Description                                                            |
| ------- | ---------------------------------- | ------ | ---------------------------------------------------------------------- |
| **200** | &nbsp;                             | &nbsp; | **Response contains a list of workflow teams.**                        |
| &nbsp;  | count                              | string | Number of records retrieved                                            |
| &nbsp;  | page                               | string | Current page number                                                    |
| &nbsp;  | pageSize                           | string | Number of records on each page                                         |
| &nbsp;  | objectType                         | string | Workflow type                                                          |
| &nbsp;  | Items                              | array  | List of workflow items                                                 |
| &nbsp;  | Items.id                           | string | Workflow Id                                                            |
| &nbsp;  | Items.objectType                   | string | Workflow object type                                                   |
| &nbsp;  | Items.name                         | string | Workflow name                                                          |
| &nbsp;  | Items.description                  | string | Description of the workflow                                            |
| &nbsp;  | Items.roleUsers                    | array  | List of role users                                                     |
| &nbsp;  | Items.roleUsers.id                 | string | Unique Id for the association between role and users                   |
| &nbsp;  | Items.roleUsers.TeamId             | string | Team Id the role user is associated with                               |
| &nbsp;  | Items.roleUsers.roleDefinitionId   | string | Role definition Id                                                     |
| &nbsp;  | Items.roleUsers.roleDefinitionName | string | Role definition name                                                   |
| &nbsp;  | Items.roleUsers.employeeId         | string | Id of the user assigned to the role                                    |
| &nbsp;  | Items.roleUsers.employeeName       | string | Name of the user assigned to the role                                  |
| &nbsp;  | Items.roleUsers.roleId             | string | Id of the role                                                         |
| &nbsp;  | &nbsp;                             | &nbsp; | &nbsp;                                                                 |
| **404** | &nbsp;                             | &nbsp; | **404 Not Found**                                                      |
| &nbsp;  | message                            | string | No workflow teams found for workflow object type: [workflowObjectType] |
| &nbsp;  | errorcode                          | string | Error code for the exception (30003)                                   |
