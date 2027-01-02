---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27ba2b42d076004799e0fe778b8be2e0157f96906f53a1f603a2c72080fde48d
title: TriggeredSend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/triggeredsend.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45d0b3034db7d2d73e324aef5a24499245fd54570ac923a4e6882b58946ab520
products:
  - Marketing Cloud Engagement
---
# TriggeredSend

The TriggeredSend object represents a specific instance of a triggered email send.

## Properties

| Name                      | Data Type                                             | Description                                                                                                                                                                                  |
| ------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Attributes`              | Array of [Attribute](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/attribute.md) objects            | Specifies attributes associated with an object.                                                                                                                                              |
| `Client`                  | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                               | Specifies the account ownership and context of an object.                                                                                                                                    |
| `CorrelationID`           | String                                                | This property specifies a identifier for all objects and is returned in the async response so it can be used for tracking purposes. This property has no uniqueness constraints. (optional). |
| `CreatedDate`             | DateTime                                              | The date and time when the object was created.                                                                                                                                               |
| `CustomerKey`             | String                                                | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                                    |
| `ID`                      | Int                                                   | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                   |
| `ModifiedDate`            | DateTime                                              | The date and time when the object was last modified.                                                                                                                                         |
| `ObjectID`                | String                                                | System-controlled, read-only text string identifier for object.                                                                                                                              |
| `ObjectState`             | String                                                | Not used.                                                                                                                                                                                    |
| `Owner`                   | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                                     | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                                      |
| `PartnerKey`              | String                                                | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                               |
| `PartnerProperties`       | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects        | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                                      |
| `Subscribers`             | Array of [Subscriber](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriber.md) objects          | Indicates subscribers associated with an object.                                                                                                                                             |
| `TriggeredSendDefinition` | [TriggeredSendDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsenddefinition.md) | Defines associated triggered send definition for triggered send.                                                                                                                             |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
- [Create a Triggered Send for a Lock and Publish Account](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_triggered_send_for_a_lock_and_publish_account_via_the_web_service_api.md)
- [Create a Triggered Send for an On-Your-Behalf Account](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_triggered_send_for_an_on_your_behalf_account_via_the_web_service_api.md)
- [Create a Triggered Send Using the Async API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_triggered_send_using_the_async_api.md)
