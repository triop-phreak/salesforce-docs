---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae7798a05fd35e6fc64c90bc1c50510cbdb276fda9053fd44321a6bff8ae602e
title: IntegrationProfileDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/integrationprofiledefinition.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/integrationprofiledefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2afe9db4a1c5b39c1338a5228894c0578c17ccc0f89dc9e132e7e2ca71b61625
products:
  - Marketing Cloud Engagement
---
# IntegrationProfileDefinition

Defines an integration profile.

## Properties

| Name                 | Data Type                                      | Description                                                                                                                               |
| -------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`             | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`      | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`        | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`        | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `Description`        | String                                         | Describes and provides information regarding the object.                                                                                  |
| `ExternalSystemType` | Int                                            | Not used.                                                                                                                                 |
| `ID`                 | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `ModifiedDate`       | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `Name`               | String                                         | Name of the object or property.                                                                                                           |
| `ObjectID`           | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`        | String                                         | Not used.                                                                                                                                 |
| `Owner`              | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`         | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties`  | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `ProfileID`          | String                                         | Not used.                                                                                                                                 |
