---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d66eafb0a8b682993294240098519a0c4a2cef1f358020bf713852e70b2947f
title: SalesforceSend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/salesforcesend_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/salesforcesend_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaf93b8fd17d1ed46f142bc860246e1e8f1878f6907b0151973a78441e90e199
products:
  - Marketing Cloud Engagement
---
# SalesforceSend

Defines a single instance of an email send using Salesforce information.

### Properties

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `Email`             | [Email](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/email.md)                              | Default email address for object.                                                                                       |
| `Exclusions`        | Array of Target objects                        | Definition.                                                                                                             |
| `FromAddress`       | String                                         | Indicates From address associated with a object.                                                                        |
| `FromName`          | String                                         | Specifies the default email message From Name.                                                                          |
| `ID`                | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `IndividualResults` | Boolean                                        | Indicates whether individual email results show in a Salesforce instance.                                               |
| `IsMultipart`       | Boolean                                        | Indicates whether the email is sent with Multipart/MIME enabled.                                                        |
| `ModifiedDate`      | DateTime                                       | Last time object information was modified.                                                                              |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |
| `SendDate`          | DateTime                                       | Indicates the date on which a send occurred.                                                                            |
| `Subject`           | String                                         | Contains subject area information for a message.                                                                        |
| `Targets`           | Array of Target objects                        | Identifies the targets used as part of a Salesforce send.                                                               |
