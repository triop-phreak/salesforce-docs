---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4e60a7001099820a3ca7be38c2b65bf9f47fbe683e08b6bff4a2fab79998c30
title: ObjectExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/objectextension.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/objectextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 127054a6e9f8b7479eb991030748c6ae4179d6207c1a876ce726d232e1baeb20
products:
  - Marketing Cloud Engagement
---
# ObjectExtension

An object that specifies a name and value property collection associated with some retrieve-only objects. The follow objects don't display as part of the WSDL. They are retrieve-only and return multiple ObjectExtension objects:

- [SendAdditionalAttribute](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_additional_email_attributes.md "Retrieving_Additional_Email_Attributes")
- [SubscriberStatusEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_the_subscriberstatusevent.md "Retrieving_the_SubscriberStatusEvent")

## Properties

| Name                | Data Type                                      | Description                                                                                                                                                                                               |
| ------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                                                 |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                                |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                                                   |
| `Properties`        | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | Specifies an array of property definitions available for an object type. You can retrieve allowed properties using the Describe method.                                                                   |
| `Type`              | String                                         | Indicates type of specific list. Valid values include Public, Private, Salesforce, GlobalUnsubscribe, and Master. Indicates the type of email to send to the address. Valid values include Text and HTML. |
