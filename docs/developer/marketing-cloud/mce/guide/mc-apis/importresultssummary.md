---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3153e113795268bf51b536db558d1f4e52b69da4f5c87ed1fe23121398bde1b3
title: ImportResultsSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/importresultssummary.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/importresultssummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bfe012730cd9fde2aa8b05614a35bdcbcd8ad174d8377d3d7b7c5af36d21566
products:
  - Marketing Cloud Engagement
---
# ImportResultsSummary

A retrieve-only object that contains status and aggregate information about an individual import started from an ImportDefinition. Possible values include:

- `New` - The Retrieve request has yet to be processed by the application.
- `Processing` - The application is processing the Retrieve request.
- `Completed` - The application has completely processed the Retrieve request.
- `Error` - An error occurred while processing the Retrieve request.
- `IOWork` - The application is currently writing information to disk.
- `Unknown` - No status is currently available for the Retrieve request.

## Properties

| Name                          | Data Type                                      | Description                                                                                                                                                                         |
| ----------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`                      | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                                                           |
| `CorrelationID`               | String                                         | Identifies correlation of objects across several requests.                                                                                                                          |
| `CreatedDate`                 | DateTime                                       | The date and time when the object was created.                                                                                                                                      |
| `CustomerKey`                 | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                           |
| `DestinationID`               | String                                         | Specifies the identifier of either the list or the data extension associated with a completed import (lists return a number value for an ID, while data extensions return an GUID). |
| `EndDate`                     | String                                         | Specifies the end data of an activity.                                                                                                                                              |
| `ID`                          | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                          |
| `ImportDefinitionCustomerKey` | String                                         | Specifies customer key associated with import definition used in an import.                                                                                                         |
| `ImportStatus`                | String                                         | Specifies import status associated with an import.                                                                                                                                  |
| `ImportType`                  | String                                         | Specfies type of import performed.                                                                                                                                                  |
| `ModifiedDate`                | String                                         | The date and time when the object was last modified.                                                                                                                                |
| `NumberDuplicated`            | Int                                            | Specifies number of duplicated records resulting from an import.                                                                                                                    |
| `NumberErrors`                | Int                                            | Indicates number of errors resulting from an import.                                                                                                                                |
| `NumberSuccessful`            | Int                                            | Specifies number of successful record imports resulting from an import action.                                                                                                      |
| `ObjectID`                    | String                                         | System-controlled, read-only text string identifier for object.                                                                                                                     |
| `ObjectState`                 | String                                         | Not used.                                                                                                                                                                           |
| `Owner`                       | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                             |
| `PartnerKey`                  | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                      |
| `PartnerProperties`           | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                             |
| `StartDate`                   | String                                         | Indicates the start date for the time period for which to retrieve import results.                                                                                                  |
| `TaskResultID`                | Int                                            | Indicates the task result ID associated with a summary of import results.                                                                                                           |
| `TotalRows`                   | Int                                            | Indicates the total number of rows included in the summary of an import.                                                                                                            |

## Methods

| Name                    | Description                                           |
| ----------------------- | ----------------------------------------------------- |
| [Retrieve](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieve.md) | Retrieves an individual object or a batch of objects. |
