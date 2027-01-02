---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a305340231f5ea220bbb61af55fb47e96d04c95048d72ffca6bd0fba969063a1
title: IntegrationProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/integrationprofile.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/integrationprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eff8fc271b0da57bfb1f5f0d58118e78355e576b0021463fca6fabaa0ee46680
products:
  - Marketing Cloud Engagement
---
# IntegrationProfile

Defines an integration profile.

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ExternalID`        | String                                         | Not used.                                                                                                                                 |
| `ExternalType`      | String                                         | Not used.                                                                                                                                 |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `ProfileID`         | String                                         | Not used.                                                                                                                                 |
| `SubscriberKey`     | String                                         | Identification of a specific subscriber.                                                                                                  |

## Related Items

- [IntegrationProfileDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/integrationprofiledefinition.md)
