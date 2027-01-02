---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c097640cc087818bec325710e3a87291de35a64f4b21026cb726f6ea65f8423
title: UsernameAuthentication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/usernameauthentication.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/usernameauthentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d3ca03b285a70db1d52ad24efdf18a71bff3ac39e55717de82ab74bc1e4ef9d
products:
  - Marketing Cloud Engagement
---
# UsernameAuthentication

## Properties

| Name                | Data Type                                      | Description                                                                                                                                  |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                                                    |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                   |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                               |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.    |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                   |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                         |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                              |
| `ObjectState`       | String                                         | Not used.                                                                                                                                    |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                                      |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                               |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                      |
| `PassWord`          | String                                         | Write-only password value; can’t be read (AccountUser) Deprecated (MessagingConfiguration) Reserved for future use (UsernameAuthentication). |
| `UserName`          | String                                         | Specifies username associated with an authentication action.                                                                                 |
