---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e8f0f27b4b7af96f890ce30bcba146a0be5bfd0a5f1973d5ecf339d4403d02a
title: UnsubscribeFromSMSPublicationMOKeyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/unsubscribefromsmspublicationmokeyword.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/unsubscribefromsmspublicationmokeyword.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac0887fda00e32dd21527f64d4383e451d2bcf42f6f3aeba0b5f6fa9a476ddff
products:
  - Marketing Cloud Engagement
---
# UnsubscribeFromSMSPublicationMOKeyword

Defines keyword used by a subscriber to unsubscribe from an SMS publication list.

## Properties

| Name                        | Data Type                                      | Description                                                                                                                               |
| --------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `AllUnsubSuccessMessage`    | String                                         | Contains message to send to subscriber when they have successfully unsubscribed from all SMS publication lists.                           |
| `Client`                    | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`             | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`               | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`               | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ID`                        | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `InvalidPublicationMessage` | String                                         | Specifies message to send in case a subscriber requests subscription to or unsubscription from an invalid publication list.               |
| `IsDefaultKeyword`          | Boolean                                        | Specifies if account defaults to this SMS keyword action if no other options are available.                                               |
| `ModifiedDate`              | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `NextMOKeyword`             | [BaseMOKeyword](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/basemokeyword.md)              | Defines next MO keyword to use in an SMS conversation.                                                                                    |
| `ObjectID`                  | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`               | String                                         | Not used.                                                                                                                                 |
| `Owner`                     | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`                | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties`         | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `SingleUnsubSuccessMessage` | String                                         | Contains message to send to subscriber when they have successfully unsubscribed from a single publication list.                           |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
