---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fad1466951d392354e558be096b0bc096e933256417c881d45727965430bccc9
title: SenderProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/senderprofile.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/senderprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71e9776a55a4117008f2a2e2cc46b7a50e08f341a60e9c3f498c706e069fe49a
products:
  - Marketing Cloud Engagement
---
# SenderProfile

The SenderProfile object is the send profile used in conjunction with an email send definition. You can override the following elements of the SenderProfile object as part of a Schedule or Perform call for an EmailSendDefinition:

- SenderProfile.FromName - Maximum length 130 characters.
- SenderProfile.FromAddress - Maximum length 100 characters, unless it contains AMPscript.
- SenderProfile.AutoForwardToName - Maximum length 100 characters.
- SenderProfile.AutoForwardToEmailAddress - Maximum length 100 characters, unless it contains AMPscript.

To set the AutoForwardToName and AutoForwardToEmailAddress, make the following changes:

- The SenderProfile.UseDefaultRMMRulesSpecified must be set to TRUE.
- The SenderProfile.UseDefaultRMMRules must be set to FALSE.
- The Reply Mail Management feature must be enabled for your account. Contact your Account Executive for more information about this feature.

All exceptions related to these fields that are thrown are the same as those thrown on a SenderProfile create call.

## Properties

| Name                               | Data Type                                             | Description                                                                                                                                                    |
| ---------------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AutoForwardToEmailAddress`        | String                                                | Indicates the email address to use with automatically forwarded email messages.                                                                                |
| `AutoForwardToName`                | String                                                | Indicates the To name to use on automatically forwarded email messages.                                                                                        |
| `AutoForwardTriggeredSend`         | [TriggeredSendDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsenddefinition.md) | Indicates the triggered send associated with an automatically forwarded email address.                                                                         |
| `AutoReply`                        | Boolean                                               | Indicates the reply associated with an automatically forwarded email message.                                                                                  |
| `AutoReplyTriggeredSend`           | [TriggeredSendDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsenddefinition.md) | Indicates the triggered send associated with an automatic reply.                                                                                               |
| `Client`                           | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                               | Specifies the account ownership and context of an object.                                                                                                      |
| `CorrelationID`                    | String                                                | Identifies correlation of objects across several requests.                                                                                                     |
| `CreatedDate`                      | DateTime                                              | The date and time when the object was created.                                                                                                                 |
| `CustomerKey`                      | String                                                | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                      |
| `DataRetentionPeriodLength`        | Short                                                 | Specifies the number of time units for which data is retained. Use this property with DataRetentionPeriodUnitOfMeasureto specify the full data retention time. |
| `DataRetentionPeriodUnitOfMeasure` | [RecurrenceTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/recurrencetypeenum.md)           | Specifies the units of time for which data is retained. Deprecated. Use DataRetentionPeriodLength and DataRetentionPeriod instead.                             |
| `Description`                      | String                                                | Describes and provides information regarding the object.                                                                                                       |
| `DirectForward`                    | Boolean                                               | Indicates whether the direct forward feature has been enabled for a sender profile.                                                                            |
| `FromAddress`                      | String                                                | Indicates From address associated with a object. Deprecated for email send definitions and triggered send definitions.                                         |
| `FromName`                         | String                                                | Specifies the default email message From Name. Deprecated for email send definitions and triggered send definitions.                                           |
| `ID`                               | Int                                                   | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                     |
| `ModifiedDate`                     | DateTime                                              | The date and time when the object was last modified.                                                                                                           |
| `Name`                             | String                                                | Name of the object or property.                                                                                                                                |
| `ObjectID`                         | String                                                | System-controlled, read-only text string identifier for object.                                                                                                |
| `ObjectState`                      | String                                                | Not used.                                                                                                                                                      |
| `Owner`                            | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                                     | Describes account ownership of subscriber in an on-your-behalf account.                                                                                        |
| `PartnerKey`                       | String                                                | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                 |
| `PartnerProperties`                | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects        | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                        |
| `ReplyManagementRuleSet`           | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md)                             | Indicates the reply mail management (RMM) rule set associated with the sender profile.                                                                         |
| `ReplyToAddress`                   | String                                                | Specifies the reply address used for any messages sent using this sender profile.                                                                              |
| `ReplyToDisplayName`               | String                                                | Optional value that specifies the display name for the email address contained in the ReplyToAddress property.                                                 |
| `SenderHeaderEmailAddress`         | String                                                | Specifies the email address to include in the sender header of a sender profile.                                                                               |
| `SenderHeaderName`                 | String                                                | Specifies name to include in the sender header of a sender profile.                                                                                            |
| `UseDefaultRMMRules`               | Boolean                                               | Indicates whether a sender profile uses the default RMM rules for that account.                                                                                |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
- [Create a Sender Profile](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_sender_profile.md "Creating_a_Sender_Profile")
