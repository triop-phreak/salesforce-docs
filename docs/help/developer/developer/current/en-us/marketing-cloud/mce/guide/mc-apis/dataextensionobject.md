---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a7eb87fb7f80f7142c11966bf025626723aae608ae1f64e6efd1889e56a81b6
title: DataExtensionObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/dataextensionobject.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dataextensionobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e61f95f3fb329ceceaca97288e91e9a80940eab36994b6df30e5f926460318d8
products:
  - Marketing Cloud Engagement
---
# DataExtensionObject

An object that represents a row in a data extension.

To modify a `DataExtensionObject` object, you need the **Email | Subscribers | Data Extension | Manage Data** permission.

## Properties

| Name                | Data Type                                      | Description                                                                                                                                                                                               |
| ------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                                                 |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                                |
| `Keys`              | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | Indicates keys used in a data extension.                                                                                                                                                                  |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                                                                                      |
| `Name`              | String                                         | Name of the object or property. If your call doesn't include an ObjectID or CustomerKey, you can use Name to look up the target data extension.                                                           |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                                                   |
| `Properties`        | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | Specifies an array of property definitions available for an object type. You can retrieve allowed properties using the Describe method.                                                                   |
| `Type`              | String                                         | Indicates type of specific list. Valid values include Public, Private, Salesforce, GlobalUnsubscribe, and Master. Indicates the type of email to send to the address. Valid values include Text and HTML. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
- [Add Data to a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/adding_data_to_data_extension_object.md)
- [Delete a Row from a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deleting_a_row_from_a_data_extension_via_the_web_service_api.md)
- [Retrieve Data from a Data Extension](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_data_from_a_data_extension.md)
- [Retrieve a Data Extension Using Customer Key](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_dataextension_object.md)
