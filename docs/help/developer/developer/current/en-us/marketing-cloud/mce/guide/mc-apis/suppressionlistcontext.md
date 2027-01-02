---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f75b42b8eac2e713289e1f17a0a8ae3db1ecb19ee7b760d300d9bb43c5b019d
title: SuppressionListContext
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/suppressionlistcontext.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/suppressionlistcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ea13123718d262923f593131c4910a66ac18eda0e6718d70977473e7fd512e9
products:
  - Marketing Cloud Engagement
---
# SuppressionListContext

Defines a context that a SuppressionListDefinition can be associated with.

## Properties

| Name                     | Data Type                                                   | Description                                                                                                                               |
| ------------------------ | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `AppliesToAllSends`      | Boolean                                                     | Indicates whether this context applies to all transactional and marketing sends.                                                          |
| `Client`                 | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                                     | Specifies the account ownership and context of an object.                                                                                 |
| `Context`                | [SuppressionListContextEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/suppressionlistcontextenum.md) | The context with which a SuppressionListDefinition is associated.                                                                         |
| `CorrelationID`          | String                                                      | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`            | DateTime                                                    | The date and time when the object was created.                                                                                            |
| `CustomerKey`            | String                                                      | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `Definition`             | [SuppressionListDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/suppressionlistdefinition.md)   | The suppression list with which a SuppressionListContext is associated.                                                                   |
| `ID`                     | Int                                                         | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `ModifiedDate`           | DateTime                                                    | The date and time when the object was last modified.                                                                                      |
| `ObjectID`               | String                                                      | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`            | String                                                      | Not used.                                                                                                                                 |
| `Owner`                  | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                                           | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`             | String                                                      | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties`      | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects              | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `Send`                   | [Send](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/send.md)                                             | Indicates send associated with the subscriber send result.                                                                                |
| `SendClassification`     | [SendClassification](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sendclassification.md)                 | Indicates the send classification to use as part of a send definition.                                                                    |
| `SendClassificationType` | [SendClassificationTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sendclassificationtypeenum.md) | Defines the type for the applicable send classification. Valid values include Operational and Marketing.                                  |
| `SenderProfile`          | tns:[SenderProfile](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/senderprofile.md)                       | Indicates sender profile associated with context.                                                                                         |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
