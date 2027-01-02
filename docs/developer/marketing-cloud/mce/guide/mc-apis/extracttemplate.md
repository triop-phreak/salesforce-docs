---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8134afacd052adf062b474a37fcac730544394a680366a387d256d9236eabe7
title: ExtractTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/extracttemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extracttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63558dd4f2cecb53221a89634cbe515ebe94a1abdd5f6e102d842a20f312ef60
products:
  - Marketing Cloud Engagement
---
# ExtractTemplate

Defines a template for performing an extract.

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `ConfigurationPage` | String                                         | The page displayed so that the user can configure the parameters to use when executing a data extract.                                    |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `Name`              | String                                         | Name of the object or property.                                                                                                           |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PackageKey`        | String                                         | Specifies the key associated with an extract package.                                                                                     |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
