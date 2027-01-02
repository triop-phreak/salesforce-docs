---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 462a7ded073cae9874d028889e4a9b9a7410d1889bceb7eb7553a664af31beba
title: SendSMSMOKeyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/sendsmsmokeyword.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sendsmsmokeyword.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 960270141a0189550f13446433e70c1e3a87972e4302c7b945ebe420fe55b083
products:
  - Marketing Cloud Engagement
---
# SendSMSMOKeyword

Defines actions to take when the specified MO keyword is received.

## Properties

| Name                 | Data Type                                      | Description                                                                                                                               |
| -------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`             | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`      | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`        | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`        | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ID`                 | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `IsDefaultKeyword`   | Boolean                                        | Specifies if account defaults to this SMS keyword action if no other options are available.                                               |
| `Message`            | String                                         | Contains contents of results message.                                                                                                     |
| `ModifiedDate`       | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `NextMOKeyword`      | [BaseMOKeyword](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/basemokeyword.md)              | Defines next MO keyword to use in an SMS conversation.                                                                                    |
| `ObjectID`           | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`        | String                                         | Not used.                                                                                                                                 |
| `Owner`              | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`         | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties`  | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `ScriptErrorMessage` | String                                         | Defines message to deliver to subscriber in case of an error in the SMS conversation.                                                     |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
