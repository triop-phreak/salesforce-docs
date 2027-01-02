---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee208216298096282e0c0db1581521d37edd439736d4947c940ceddbe14fb86d
title: AccountPrivateLabel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/accountprivatelabel.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/accountprivatelabel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 772d17c2fda8e9f2669dae7ed7d627e569b688f1819a6b7c1fd927d8516fe136
products:
  - Marketing Cloud Engagement
---
# AccountPrivateLabel

Contains information about the private labels for an account.

## Properties

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                               |
| `ColorPaletteXML`   | String                                         | An XML string that defines colors for a private label.                                                                  |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object. This property corresponds to the external key assigned to an object.     |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                              |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                    |
| `Name`              | String                                         | Name of the object or property.                                                                                         |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `ObjectState`       | String                                         | Not used.                                                                                                               |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `OwnerMemberID`     | Int                                            | Identifies MID of AccountPrivateLabel owner.                                                                            |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
