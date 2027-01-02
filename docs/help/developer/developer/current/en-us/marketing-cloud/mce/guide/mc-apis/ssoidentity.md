---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed2d057608e10359dc13bf4d70662c9c0de70e44a47ea5de5828854f891f6a85
title: SsoIdentity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/ssoidentity.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssoidentity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73285142abe006544a0ce33aed864e96f1f9227d7df5bae29534f504232551fc
products:
  - Marketing Cloud Engagement
---
# SsoIdentity

Contains information about the single sign-on identity to use when logging into an account.

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `FederatedID`       | String                                         | Provides the identifier sent by the identity provider to identify a specific user. This data associates to the account via SAML metadata. |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `IsActive`          | Boolean                                        | Specifies whether the object is active.                                                                                                   |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
