---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa203d323f3ccc34722dfef122d1f0bcd92f5d867018b82b681770efdbedb9b6
title: POST /contacts/v1/contacts/actions/restrict?type=listReference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/restrict-contact-listreference.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/restrict-contact-listreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e860234d1931ffa16f146edbc56bd351fe8122201d72aa603fbce980157aba94
products:
  - Marketing Cloud Engagement
---
# POST /contacts/v1/contacts/actions/restrict?type=listReference

## Overview

Restricts processing for contacts identified by listReference values in the request. This operation runs asynchronously. Use the OperationID value returned to check the status of the delete.

## JSON Parameters

| Name                            | Type    |     | Description                                                                                                                                                                                                                                                                          |
| ------------------------------- | ------- | --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| targetList                      | object  |     | Object used to identify list. Can include ListType and ListKey objects.                                                                                                                                                                                                              |
| targetList.ListType             | object  |     | Object that includes list type information. Can include listTypeID or ListTypeKey. The only valid value for ListTypeID is 3, indicating a data extension.                                                                                                                            |
| targetList.listKey              | string  |     | ID used to identify the list.                                                                                                                                                                                                                                                        |
| deleteListWhenCompleted         | boolean |     | Indicates whether to delete the list after requesting it. This option doesn't apply to lists identified by ID, key, or reference. If this option is true, the process skips lists marked as not deletable, issues a warning, and continues processing remaining lists.               |
| deleteListContentsWhenCompleted | boolean |     | Indicates whether to delete the contents of a list after requesting it. This option doesn't apply to lists identified by ID, key, or reference. If this option is true, the process skips lists marked as not deletable, issues a warning, and continues processing remaining lists. |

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
