---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4419b1b0273dfe2e970f622964fe1ee88bc39fcd595ce3188bd6756ca4024a7f
title: SubscriberList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/subscriberlist.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2de47c4fe11b7db54674d6771546a2dd7d289fb73f1cc9a82670e0ec420ca76b
products:
  - Marketing Cloud Engagement
---
# SubscriberList

Use the SubscriberList object to retrieve lists for a specific subscriber.

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Action`            | String                                         | Defines the action to take for the specified object.                                                                                      |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `List`              | [List](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/list.md)                                | List associated with an object.                                                                                                           |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `Status`            | [SubscriberStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberstatus.md)        | Defines status of object. Status of an address.                                                                                           |
| `Subscriber`        | [Subscriber](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriber.md)                    | Identifies subscriber used in call.                                                                                                       |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
- [Add Subscribers to a List](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/adding_subscribers_to_a_list.md)
- [Manage Subscribers On Lists](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/managing_subscribers_on_lists.md)
