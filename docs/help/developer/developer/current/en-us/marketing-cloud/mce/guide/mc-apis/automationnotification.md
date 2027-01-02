---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8b6c6c2f28653f4d9f2166f9187d19f09edccaf561ecad9b9177531710c422d
title: AutomationNotification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/automationnotification.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationnotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3585a941bd7c80a392114f4de705e9bb24c4f0892dee9582cea2a7e4060d1fc5
products:
  - Marketing Cloud Engagement
---
# AutomationNotification

Contains information about a notification in an automation.

## Properties

| Name                | Data Type                                                    | Description                                                                                                 |
| ------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `Address`           | Array of [AutomationInstance](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationinstance.md) objects | Identifies collection of automation instances within an account.                                            |
| `Body`              | String                                                       | Includes text associated with the notification.                                                             |
| `ChannelType`       | String                                                       | Indicates channel associated with notification.                                                             |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                               | Defines which account owns the automation.                                                                  |
| `CorrelationID`     | String                                                       | Identifies calls involved in a specific asynchronous process.                                               |
| `CreatedDate`       | DateTime                                                     | The date and time when the object was created.                                                              |
| `CustomerKey`       | String                                                       | User-supplied unique identifier for an object within an object type.                                        |
| `Description`       | String                                                       | Includes description of notification.                                                                       |
| `ID`                | Int                                                          | Read-only legacy identifier for an object. Not supported on all objects.                                    |
| `ModifiedDate`      | DateTime                                                     | The date and time when the object was last modified.                                                        |
| `Name`              | String                                                       | Name of the object or property.                                                                             |
| `NotificationType`  | String                                                       | Indicates notifications to use when automation completes.                                                   |
| `ObjectID`          | String                                                       | System-controlled, read-only text string identifier for object.                                             |
| `ObjectState`       | String                                                       | Reserved for future use.                                                                                    |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                                     | Describes account ownership of subscriber in an on-your-behalf account.                                     |
| `PartnerKey`        | String                                                       | Unique identifier provided by partner for an object. This property is accessible only via API.              |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects               | A collection of metadata supplied by client and stored by system. This property is accessible only via API. |

## Related Items

- [Automation](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automation.md)
