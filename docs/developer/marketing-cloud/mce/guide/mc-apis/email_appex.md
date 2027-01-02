---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16f9aed80d57fc19cbf5effbdd7259bf023c78ffb4162ba7d3fc34f711272e63
title: Email
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/email_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/email_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78cc6dab7db90af9dfd2ff79acb7f5bc39c80547842ce3c95aac5c51cdfd6318
products:
  - Marketing Cloud Engagement
---
# Email

Represents an classic email created in Email Studio.

## Properties

| Name                    | Data Type                                      | Description                                                                                                             |
| ----------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `CategoryID`            | Int                                            | Specifies the identifier of the folder.                                                                                 |
| `CharacterSet`          | String                                         | Indicates encoding used in an email message.                                                                            |
| `Client`                | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                               |
| `ClonedFromID`          | Int                                            | ID of email message from which the specified email message was created.                                                 |
| `ContentAreas`          | Array of objects                               | Contains information about content areas included in an email message.                                                  |
| `ContentCheckStatus`    | String                                         | Indicates whether content validation has completed for this email message.                                              |
| `CorrelationID`         | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`           | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`           | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `EmailType`             | String                                         | Defines preferred email type.                                                                                           |
| `Folder`                | String                                         | Specifies folder information (Retrieve only) - Deprecated.                                                              |
| `HTMLBody`              | String                                         | Contains HTML body of an email message.                                                                                 |
| `HasDynamicSubjectLine` | Boolean                                        | Indicates if email message contains a dynamic subject line.                                                             |
| `ID`                    | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `IsActive`              | Boolean                                        | Specifies if the object is active.                                                                                      |
| `IsHTMLPaste`           | Boolean                                        | Indicates if email message was created via pasted HTML.                                                                 |
| `ModifiedDate`          | DateTime                                       | Last time object information was modified.                                                                              |
| `Name`                  | String                                         | Name of the object or property.                                                                                         |
| `ObjectID`              | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `Owner`                 | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`            | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties`     | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |
| `Status`                | [SubscriberStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberstatus.md) object | Defines status of object.                                                                                               |
| `Subject`               | String                                         | Contains subject area information for a message.                                                                        |
| `TextBody`              | String                                         | Contains raw text body of a message.                                                                                    |
