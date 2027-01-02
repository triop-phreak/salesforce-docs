---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65b00a6c5f388b257a59bf2af51996c3193273cf82327615fd42edf8c7500fe4
title: POST /contacts/v1/contacts/actions/restrict?type=ids
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/restrict-contact-id.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/restrict-contact-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a59ce5363ed1d9ef3125e6203f810804fda44bc96d05fdf428d2605c87eab94c
products:
  - Marketing Cloud Engagement
---
# POST /contacts/v1/contacts/actions/restrict?type=ids

## Overview

Restricts processing for contacts identified by ContactID values in the request. This operation runs asynchronously. Use the OperationID value returned to check the status of the delete.

| Name   | Type  |          | Description                       |
| ------ | ----- | -------- | --------------------------------- |
| Values | array | Required | Array of contact IDs to restrict. |

## Responses

| Status  | Name                    | Type    | Description                                                                                                                                                             |
| ------- | ----------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **200** | &nbsp;                  | &nbsp;  | **Restrict request response**                                                                                                                                           |
| &nbsp;  | operationInitiated      | boolean | System-initiated restrict operation.                                                                                                                                    |
| &nbsp;  | operationID             | integer | Auto-generated restrict operation ID. Keep track of this ID because it allows you to check the status of a restriction and decide how to proceed if there is a failure. |
| &nbsp;  | requestServiceMessageID | guid    | Service message ID for the request.                                                                                                                                     |
| &nbsp;  | responseDateTime        | integer | The datetime restrict response is created in the system in GMT time.                                                                                                    |
| &nbsp;  | hasErrors               | boolean | The requested operation is initiated with an error or not.                                                                                                              |
| &nbsp;  | resultMessages          | array   | Array of messages about the restrict operation.                                                                                                                         |
| &nbsp;  | serviceMessageID        | guid    | Service message ID for the response.                                                                                                                                    |
| &nbsp;  | &nbsp;                  | &nbsp;  | &nbsp;                                                                                                                                                                  |
| **400** | &nbsp;                  | &nbsp;  | **Bad restrict request response**                                                                                                                                       |
| &nbsp;  | operationInitiated      | boolean | System-initiated restrict operation.                                                                                                                                    |
| &nbsp;  | operationID             | integer | Auto-generated restrict operation ID. Keep track of this ID because it allows you to check the status of a restriction and decide how to proceed if there is a failure. |
| &nbsp;  | requestServiceMessageID | guid    | Service message ID for the request.                                                                                                                                     |
| &nbsp;  | responseDateTime        | integer | The datetime restrict response is created in the system in GMT time.                                                                                                    |
| &nbsp;  | hasErrors               | boolean | The requested operation is initiated with error or not. For a 400 response this is true.                                                                                |
| &nbsp;  | resultMessages          | array   | Array of messages about the restrict operation, with details about the bad request, like resulttype and resultcode.                                                     |
| &nbsp;  | serviceMessageID        | guid    | Service message ID for the response.                                                                                                                                    |
