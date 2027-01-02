---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee0bb28fff36855a4c7aeb2cd0d6df19045d710fa75e1cb4810736fed35eba7f
title: SurveyEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/surveyevent.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/surveyevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e77cca115942d1bbf45b6bddc555256215bdbd11596a38b449a5361de172aa24
products:
  - Marketing Cloud Engagement
---
# SurveyEvent

Contains information about when a survey response took place. The application generates one survey for each question and answer pair within a survey.

## Properties

| Name                              | Data Type                                      | Description                                                                                                                                                                  |
| --------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Answer`                          | String                                         | The answer provided by a subscriber to the survey question.                                                                                                                  |
| `BatchID`                         | Int                                            | Ties triggered send sent events to other events (like clicks and opens that occur at a later date and time).                                                                 |
| `Client`                          | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                                                                                    |
| `CorrelationID`                   | String                                         | Identifies correlation of objects across several requests.                                                                                                                   |
| `CreatedDate`                     | DateTime                                       | The date and time when the object was created.                                                                                                                               |
| `CustomerKey`                     | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                    |
| `EventDate`                       | DateTime                                       | Date when a tracking event occurred.                                                                                                                                         |
| `EventType`                       | [EventType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/eventtype.md)                      | The type of tracking event.                                                                                                                                                  |
| `ID`                              | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                   |
| `ModifiedDate`                    | DateTime                                       | The date and time when the object was last modified.                                                                                                                         |
| `ObjectID`                        | String                                         | System-controlled, read-only text string identifier for object.                                                                                                              |
| `ObjectState`                     | String                                         | Not used.                                                                                                                                                                    |
| `Owner`                           | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                      |
| `PartnerKey`                      | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                               |
| `PartnerProperties`               | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                      |
| `Question`                        | String                                         | Specifies question associated with a survey event.                                                                                                                           |
| `SendID`                          | Int                                            | Contains identifier for a specific send.                                                                                                                                     |
| `SubscriberKey`                   | String                                         | Identification of a specific subscriber.                                                                                                                                     |
| `TriggeredSendDefinitionObjectID` | String                                         | Identifies the triggered send definition associated with an event. This value also appears in tracking events to allow you to tie those events to a specific triggered send. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
