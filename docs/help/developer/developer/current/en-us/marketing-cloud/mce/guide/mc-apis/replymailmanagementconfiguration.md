---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c95dc513f698873c0adbfd34ae8d6c5a018ba9c30733c326856618daf55d305e
title: ReplyMailManagementConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/replymailmanagementconfiguration.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/replymailmanagementconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92cd957014d989e319a0cd43961185f819bf151d5cc1997d7a7fa06894fb9441
products:
  - Marketing Cloud Engagement
---
# ReplyMailManagementConfiguration

An object that contains configuration settings for the reply mail management in an account.

## Properties

| Name                        | Data Type                                      | Description                                                                                                                                                                                                                          |
| --------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `AutoReplyBody`             | String                                         | Contains the content of the message sent as an automatic reply.                                                                                                                                                                      |
| `AutoReplySubject`          | String                                         | Contains the subject of the email message sent as an automatic reply.                                                                                                                                                                |
| `Client`                    | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                                                                                                            |
| `CorrelationID`             | String                                         | Identifies correlation of objects across several requests.                                                                                                                                                                           |
| `CreatedDate`               | DateTime                                       | The date and time when the object was created.                                                                                                                                                                                       |
| `CustomerKey`               | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                                                                            |
| `DeleteAutoReplies`         | Boolean                                        | Specifies whether auto-replies to a send are deleted instead of forwarded to the RMM-configured email address. A value of **true** indicates the auto-replies are deleted. A value of **false** allows the messages to be forwarded. |
| `DNSRedirectComplete`       | Boolean                                        | Specifies whether a reply domain's DNS has been redirected to Marketing Cloud Engagement IP addresses. A value of **true** indicates a reply domain's DNS has been redirected.                                                       |
| `EmailDisplayName`          | String                                         | Specifies the From name associated with the From email address as part of reply mail management configuration.                                                                                                                       |
| `EmailReplyAddress`         | String                                         | Specifies the From email address to be used for outbound email messages within a reply mail management configuration.                                                                                                                |
| `ForwardingAddress`         | String                                         | Specifies forwarding address for inbound emails resulting from a send.                                                                                                                                                               |
| `ID`                        | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                                                           |
| `ModifiedDate`              | DateTime                                       | The date and time when the object was last modified.                                                                                                                                                                                 |
| `ObjectID`                  | String                                         | System-controlled, read-only text string identifier for object.                                                                                                                                                                      |
| `ObjectState`               | String                                         | Not used.                                                                                                                                                                                                                            |
| `Owner`                     | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                                                                              |
| `PartnerKey`                | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                                                                       |
| `PartnerProperties`         | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                                                                              |
| `ReplySubdomain`            | String                                         | Specifies subdomain associated with a reply mail management subdomain.                                                                                                                                                               |
| `SendAutoReplies`           | Boolean                                        | Indicates whether automatic replies are sent as part of a reply mail management configuration. A value of true indicates that automatic replies are sent.                                                                            |
| `SupportLeaveKeyword`       | Boolean                                        | Indicates whether a reply mail management configuration supports a leave keyword. A value of true indicates support for a leave keyword.                                                                                             |
| `SupportMisspelledKeywords` | Boolean                                        | Indicates whether a reply mail management configuration supports misspelled keywords.A value of true indicates support for misspelled keywords.                                                                                      |
| `SupportOptOutKeyword`      | Boolean                                        | Indicates whether a reply mail management configuration supports an opt-out keyword. A value of true indicates support for an opt-out keyword.                                                                                       |
| `SupportRemoveKeyword`      | Boolean                                        | Indicates whether a reply mail management configuration supports a remove keyword. A value of true indicates support for a remove keyword.                                                                                           |
| `SupportUnsubKeyword`       | Boolean                                        | Indicates whether a reply mail management configuration supports an unsubscribe keyword. A value of true indicates support for an unsubscribe keyword.                                                                               |
| `SupportUnsubscribeKeyword` | Boolean                                        | Indicates whether a reply mail management configuration supports an unsubscribe keyword. A value of true indicates support for an unsubscribe keyword.                                                                               |
| `SupportUnsubscribes`       | Boolean                                        | Indicates whether a reply mail management configuration allows subscribers to unsubscribe. A value of true indicates subscribers can unsubscribe via the reply mail management configuration.                                        |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
