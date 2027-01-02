---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 837dda0ab5a183ac2fcd952a3922053edfbf9675b126291b3e3daaea6fb47758
title: ProgramManifestTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/programmanifesttemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/programmanifesttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 600412c1367a916a3aee1f7e5d031314fe9fdce56bf22f7dead9957d1533061a
products:
  - Marketing Cloud Engagement
---
# ProgramManifestTemplate

An object that contains templates for programs or configurations that can be reused across different implementations.

## Properties

| Name                | Data Type                                      | Description                                                                                                                                                                                               |
| ------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                                                                                 |
| `Content`           | String                                         | The template content.                                                                                                                                                                                     |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                                                 |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                                |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                                                                                 |
| `OperationType`     | String                                         | Specifies metadata about the type of operation to perform.                                                                                                                                                |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                                                   |
| `Type`              | String                                         | Indicates type of specific list. Valid values include Public, Private, Salesforce, GlobalUnsubscribe, and Master. Indicates the type of email to send to the address. Valid values include Text and HTML. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
