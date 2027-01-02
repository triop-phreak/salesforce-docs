---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10a8cb2007fceef6545b55a2cdad0688cb46f3c091ae1a02cc148fd79d7701cd
title: ContentValidation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/contentvalidation.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/contentvalidation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 677180495d73068893799147aa642774212fb4aa395931095975efb9aacc3347
products:
  - Marketing Cloud Engagement
---
# ContentValidation

An object that contains information that’s used to validate content in an email.

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | An ID that creates a relationship between objects across several requests.                                                                |
| `CreatedDate`       | String                                         | The date and time when the object was created. Read-only.                                                                                 |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `Email`             | [Email](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/email.md) object                       | Default email address for object. Indicates if subscriber information can be used for email sends.                                        |
| `ID`                | Integer                                        | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `ModifiedDate`      | String                                         | The date and time when the object was last modified.                                                                                      |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `ObjectID`          | String                                         | A unique identifier for the object. Read-only.                                                                                            |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an account that is managed on your behalf.                                                   |
| `PartnerKey`        | String                                         | A unique identifier for an object, provided by a partner. This property can only be accessed by using the API.                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties can only be accessed by using the API.         |
| `Subscribers`       | Array of [Subscriber](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriber.md) objects   | Indicates subscribers associated with an object.                                                                                          |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
- [Email Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/email.md)
- [Asynchronous Processing](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap_tech_articles_asynch.md)
