---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4973691acc67e407fe9c7822b8409c1859dd0c1e5b08da0519ccbdf68fb3f3c
title: SendEmailMOKeyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/sendemailmokeyword.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sendemailmokeyword.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0c927faf7f686eed0818dd47e2a7dbb7add361b6507980f7b0352c20331f7a8
products:
  - Marketing Cloud Engagement
---
# SendEmailMOKeyword

Defines a triggered email that MobileConnect sends when a subscriber sends an SMS keyword to your short code or phone number.

## Properties

| Name                  | Data Type                                             | Description                                                                                                                                                                                             |
| --------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`              | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                               | Specifies the account ownership and context of an object.                                                                                                                                               |
| `CorrelationID`       | String                                                | Identifies correlation of objects across several requests.                                                                                                                                              |
| `CreatedDate`         | DateTime                                              | The date and time when the object was created.                                                                                                                                                          |
| `CustomerKey`         | String                                                | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. It represents both the name and the verb in the SMS exchange. |
| `FailureMessage`      | String                                                | Defines message to deliver in case the email send fails.                                                                                                                                                |
| `ID`                  | Int                                                   | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                              |
| `IsDefaultKeyword`    | Boolean                                               | Specifies if account defaults to this SMS keyword action if no other options are available.                                                                                                             |
| `MissingEmailMessage` | String                                                | Defines message to send if MO message doesn't contain a valid email address.                                                                                                                            |
| `ModifiedDate`        | DateTime                                              | The date and time when the object was last modified.                                                                                                                                                    |
| `NextMOKeyword`       | [BaseMOKeyword](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/basemokeyword.md)                     | Defines next MO keyword to use in an SMS conversation.                                                                                                                                                  |
| `ObjectID`            | String                                                | System-controlled, read-only text string identifier for object.                                                                                                                                         |
| `ObjectState`         | String                                                | Not used.                                                                                                                                                                                               |
| `Owner`               | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                                     | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                                                 |
| `PartnerKey`          | String                                                | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                                          |
| `PartnerProperties`   | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects        | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                                                 |
| `SuccessMessage`      | String                                                | Defines SMS message to send if triggered email send succeeds.                                                                                                                                           |
| `TriggeredSend`       | [TriggeredSendDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsenddefinition.md) | Specifies triggered send definition to use as part of the SendEmailMOKeyword object's action.                                                                                                           |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
