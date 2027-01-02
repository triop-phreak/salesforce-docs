---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2786510832784d53a80e84d17e36743b88d9c7440ac7ca42cf553a9c29be9cd1
title: HelpMOKeyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/helpmokeyword.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/helpmokeyword.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72fec50e969a53f66264b549626ffd75e81120ea4dfaefc3425d0a1277840530
products:
  - Marketing Cloud Engagement
---
# HelpMOKeyword

Defines actions associated with the HELP SMS keyword for an account.

## Properties

| Name                 | Data Type                                      | Description                                                                                                                               |
| -------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`             | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`      | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`        | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`        | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `DefaultHelpMessage` | String                                         | Contains default message to deliver for a HELP MO message.                                                                                |
| `FriendlyName`       | String                                         | Contains the friendly name for a HELP MO keyword.                                                                                         |
| `ID`                 | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `IsDefaultKeyword`   | Boolean                                        | Specifies if account defaults to this SMS keyword action if no other options are available.                                               |
| `MenuText`           | String                                         | Defines text to use for outlining multiple response options in the response to a HELP MO request.                                         |
| `ModifiedDate`       | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `MoreChoicesPrompt`  | String                                         | Text used to inform MO message sender of more available choices as part of a HELP keyword action.                                         |
| `ObjectID`           | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`        | String                                         | Not used.                                                                                                                                 |
| `Owner`              | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`         | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties`  | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
