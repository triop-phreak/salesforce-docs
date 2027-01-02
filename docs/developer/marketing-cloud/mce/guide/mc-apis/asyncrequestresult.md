---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cad3961f74fccff8b77c0d4d77d558d8db1f03e01dc23870375758353688506e
title: AsyncRequestResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/asyncrequestresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncrequestresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a18164bd83f794c730bdc150e8fcbca91e099182d7bc28de6a4b96f0ad42d40
products:
  - Marketing Cloud Engagement
---
# AsyncRequestResult

Contains information about the status of an asynchronous request.

## Properties

| Name                | Data Type                                      | Description                                                                                                                 |
| ------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `CallMessage`       | String                                         | A message that provides more information about the status of the request.                                                   |
| `CallStatus`        | String                                         | The status of the asynchronous request.                                                                                     |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Contains information about the account that the asynchronous request was executed from.                                     |
| `CompleteDate`      | DateTime                                       | The date and time when the asynchronous request completed.                                                                  |
| `CorrelationID`     | String                                         | Identifies the correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the asynchronous request was created.                                                                |
| `CustomerKey`       | String                                         | A user-defined unique identifier for the request.                                                                           |
| `ID`                | Int                                            | A system-defined unique identifier for the request.                                                                         |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                        |
| `ObjectID`          | String                                         | A system-defined unique identifier for the request.                                                                         |
| `ObjectState`       | String                                         | Not used.                                                                                                                   |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes the account ownership of a subscriber in an on-your-behalf account.                                               |
| `PartnerKey`        | String                                         | A unique identifier provided by a partner for an object. This property is accessible only via the API.                      |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via the API. |
| `Status`            | String                                         | The status of the asynchronous request.                                                                                     |

## Related Items

- [Asynchronous Processing](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap_tech_articles_asynch.md)
