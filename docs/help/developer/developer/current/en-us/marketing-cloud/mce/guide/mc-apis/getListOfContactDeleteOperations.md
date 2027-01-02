---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4d2cda15990d5ffba290743282a18cf1b0f4baa85b595a52a4d8c63240785c4
title: Retrieve a List of Contact Deletion Operations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getListOfContactDeleteOperations.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/getListOfContactDeleteOperations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 227adbff4d89daff957f4d0f011bdef3cd47a52408408b9d3f201c2c38059872
products:
  - Marketing Cloud Engagement
---
# Retrieve a List of Contact Deletion Operations

Review a list of historical requests to delete contacts.

To retrieve a list of delete operations, issue a GET request to `/contacts/v1/contacts/deleteOperations`.

## Responses

| Status      | Name                        | Type     | Description                                                                                                                                    |
| ----------- | --------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **200**     | &nbsp;                      | &nbsp;   | **Successfully retrieved the list of contact delete operations**                                                                               |
| &nbsp;      | `items`                     | array    | An array that contains information about contact delete operations.                                                                            |
| &nbsp;      | `items.operationID`         | long     | The unique ID of the operation. Use this ID in subsequent requests to check the status of the operation.                                       |
| &nbsp;      | `items.eid`                 | long     | The enterprise ID (EID) of the parent account of the business unit.                                                                            |
| &nbsp;      | `items.mid`                 | long     | The member ID (MID) of the business unit account.                                                                                              |
| &nbsp;      | `items.employeeID`          | long     | The employee ID of the user who created the contact delete operation.                                                                          |
| &nbsp;      | `items.OperationRequestID`  | string   | The request ID of the operation.                                                                                                               |
| &nbsp;      | `items.status`              | string   | The status of the operation. Possible values: `PendingProcessing`, `Cancelling`, `Cancelled`, `Failed`, `Completed`, or `CompletedWithErrors`. |
| &nbsp;      | `items.scheduledTime`       | datetime | The date and time when the operation is scheduled to start.                                                                                    |
| &nbsp;      | `items.startTime`           | datetime | The date and time when the operation started.                                                                                                  |
| &nbsp;      | `items.endTime`             | datetime | The date and time when the operation ended.                                                                                                    |
| &nbsp;      | `items.listTypeID`          | Short    | The type of list used in the operation.                                                                                                        |
| &nbsp;      | `items.listIdentifier`      | string   | The identifier of the list used in the operation.                                                                                              |
| &nbsp;      | `items.listKey`             | string   | The key of the list used in the operation.                                                                                                     |
| &nbsp;      | `items.listName`            | string   | The name of the list used in the operation.                                                                                                    |
| &nbsp;      | `items.expectedListCount`   | long     | The estimated number of contacts to delete in the operation.                                                                                   |
| &nbsp;      | `items.actualListCount`     | long     | The actual number of contacts to delete in the operation.                                                                                      |
| &nbsp;      | `items.successCount`        | long     | The number of contacts successfully deleted in the operation.                                                                                  |
| &nbsp;      | `items.errorCount`          | long     | The number of contacts that weren't deleted because an error occurred.                                                                         |
| &nbsp;      | `items.deleteType`          | string   | The type of delete performed. Possible values: `None`, `ContactAndAttributes`, or `AttributesOnly`.                                            |
| &nbsp;      | `items.operationName`       | string   | The name of the operation.                                                                                                                     |
| &nbsp;      | `items.restorableUntilDate` | datetime | The deadline to restore contacts deleted by the operation.                                                                                     |
| &nbsp;      | `items.createdDate`         | datetime | The creation date of the operation.                                                                                                            |
| &nbsp;      | `items.createdBy`           | long     | The employee ID of the user who created the operation.                                                                                         |
| &nbsp;      | `pageNumber`                | integer  | The page number of results retrieved.                                                                                                          |
| &nbsp;      | `pageSize`                  | integer  | The number of results returned on each page.                                                                                                   |
| &nbsp;      | `count`                     | integer  | The number of contacts deleted in the operation.                                                                                               |
| &nbsp;      | `resultMessages`            | array    | An array of returned error messages generated while processing the request.                                                                    |
| &nbsp;      | `requestservicemessageid`   | string   | The service message ID for the request.                                                                                                        |
| &nbsp;      | `servicemessageid`          | string   | The service message ID for the response.                                                                                                       |
| &nbsp;      | &nbsp;                      | &nbsp;   | &nbsp;                                                                                                                                         |
| **default** | &nbsp;                      | &nbsp;   | **Unexpected error**                                                                                                                           |
| &nbsp;      | `pageNumber`                | integer  | The page number of results retrieved.                                                                                                          |
| &nbsp;      | `pageSize`                  | integer  | The number of results returned on each page.                                                                                                   |
| &nbsp;      | `count`                     | integer  | The number of contacts deleted in the operation.                                                                                               |
| &nbsp;      | `resultMessages`            | array    | An array of error messages generated while processing the request.                                                                             |
| &nbsp;      | `requestservicemessageid`   | string   | Service message ID for the request.                                                                                                            |
| &nbsp;      | `servicemessageid`          | string   | Service message ID for the response.                                                                                                           |
