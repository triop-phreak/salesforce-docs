---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f85b2166092ffa25fc52f1ef13563a37ef1b5ece6a5ae618ff09bfc655f1447
title: Email Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/email-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/email-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 295577a4b78233a1ddb98fbdaae1919e88193ab59e43bb4cfcf56b79f4ee308d
products:
  - Marketing Cloud Account Engagement
---
# Email Object

Use email resources to send emails to prospects, and to learn how prospects responded to the emails. Learn more about email in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_email_marketing_parent.htm).

The API to access the Email object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                  | **Ability Requirements**                                                                  |
| ------------- | ------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/emails?<params>`          | Marketing > Emails > Emails > Send One-to-one ability                                     |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/emails/<id>?<params>`     | Marketing > Emails > Emails > View ability                                                |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/emails?<params>`          | Marketing > Emails > Emails > View ability                                                |
| Add Tag       | `POST`        | `https://pi.pardot.com/api/v5/objects/emails/<id>/do/addTag`    | Marketing > Emails > Emails > Create AND Marketing > Segmentation > Tags > Create ability |
| Remove Tag    | `POST`        | `https://pi.pardot.com/api/v5/objects/emails/<id>/do/removeTag` | Marketing > Emails > Emails > Create AND Marketing > Segmentation > Tags > Create ability |
| Copy to CMS   | `POST`        | `https://pi.pardot.com/api/v5/objects/emails/<id>/do/copyToCms` | Marketing > Emails > Sent > Copy to CMS                                                   |

## Fields

### Required Editable Fields

| **Field**    | **Type** | **Description**                                                  |
| ------------ | -------- | ---------------------------------------------------------------- |
| `name`       | String   | The name of the object for identification in Account Engagement. |
| `campaignId` | Integer  | The ID of the campaign related to this object.                   |
| `prospectId` | Integer  | The ID of the prospect you're sending the email to.              |

### Optional Editable Fields

| **Field**         | **Type**                                     | **Description**                                                                                                                                                                                                                                          |
| ----------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `subject`         | String                                       | The email subject.                                                                                                                                                                                                                                       |
| `textMessage`     | String                                       | The text content of the email's message. This field isn’t queryable.                                                                                                                                                                                     |
| `htmlMessage`     | String                                       | The HTML content of the email's message. This field isn’t queryable.                                                                                                                                                                                     |
| `senderOptions`   | [Sender Options[]](#senderoptions-fields)    | An array of the sender options.                                                                                                                                                                                                                          |
| `replyToOptions`  | [Reply To Options[]](#replytooptions-fields) | An array of the reply to address options.                                                                                                                                                                                                                |
| `scheduledTime`   | DateTime                                     | The ISO 8601 date and time to send the email. Write-Only field on create operation.                                                                                                                                                                      |
| `isOperational`   | Boolean                                      | When `true`, the email is sent to the prospect regardless of opt-out status. Your account must have [Operational Email Sending](https://help.salesforce.com/s/articleView?id=sf.pardot_operational_email_enable.htm&type=5) enabled to use this setting. |
| `emailTemplateId` | Integer                                      | The ID of the email template used for the email.                                                                                                                                                                                                         |
| `trackerDomainId` | Integer                                      | The ID of the tracker domain used for the email.                                                                                                                                                                                                         |
| `folderId`        | Integer                                      | The ID of the folder containing this object.                                                                                                                                                                                                             |

### Read-Only Fields

| **Field**         | **Type**                       | **Description**                                                                                                                                                                                                                                                         |
| ----------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`              | Integer                        | The ID of the email.                                                                                                                                                                                                                                                    |
| `clientType`      | String                         | The type of client that was used to send the email. The value is `Builder` if the email was sent using the Lightning Email Builder, or `Web` if it was sent using the legacy Pardot email builder.                                                                      |
| `createdById`     | Integer                        | The ID of the user who created this object.                                                                                                                                                                                                                             |
| `listId`          | Integer                        | This property is deprecated and its value is always `null`. To view the lists that are associated with an email, retrieve the [List Email](https://developer.salesforce.com/docs/marketing/pardot/guide/list-email-v5.md) object for the email. This object contains a `reciepientLists` property and a `suppressionLists` property. |
| `listEmailId`     | Integer                        | The ID of the list email associated with this email.                                                                                                                                                                                                                    |
| `sentAt`          | DateTime                       | The date and time when the email was sent.                                                                                                                                                                                                                              |
| `createdBy`       | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)           | User object representing the user who created this object. See documentation for User for fields.                                                                                                                                                                       |
| `campaign`        | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md)     | Campaign object representing the campaign associated with this object. See documentation for Campaign for fields.                                                                                                                                                       |
| `list`            | [List](https://developer.salesforce.com/docs/marketing/pardot/guide/list-v5.md)             | List object representing the list associated with this email. See documentation for List for fields.                                                                                                                                                                    |
| `listEmail`       | [List Email](https://developer.salesforce.com/docs/marketing/pardot/guide/list-email-v5.md) | List Email object representing the list email associated with this email. See documentation for List Email for fields.                                                                                                                                                  |
| `salesforceCmsId` | String                         | The ID of the copied email when using `copyToCms`. If the email isn't successfully copied, the value is `null`.                                                                                                                                                         |
| `type`            | Enum                           | The content type of the email. Possible values are `html` (Read and Query only), `text`, and `htmlAndText`.                                                                                                                                                             |

### senderOptions Fields

| **Field Name**                        | **Data Type** | **Description**                                                                                                                                                                                                     |
| ------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `senderOptions.type`                  | String        | The sending user type. Possible values: `general_user`, `specific_user`, `assigned_user`, or `account_owner`. When performing read or query, `account_custom_field` and `prospect_custom_field` are also available. |
| `senderOptions.address`               | String        | The sending email address.                                                                                                                                                                                          |
| `senderOptions.name`                  | String        | The name of the sender.                                                                                                                                                                                             |
| `senderOptions.userId`                | Integer       | The user ID of the sender.                                                                                                                                                                                          |
| `senderOptions.prospectCustomFieldId` | Integer       | The ID of the prospect custom field that contains the sender value.                                                                                                                                                 |
| `senderOptions.accountCustomFieldId`  | Integer       | The ID of the account custom field that contains the sender value.                                                                                                                                                  |

### replyToOptions Fields

| **Field Name**                         | **Data Type**  | **Description**                                                                                  |
| -------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------ |
| `replyToOptions.type`                  | Enum`<string>` | The reply to user type. For Create operations, the only possible value is `general_address`.     |
| `replyToOptions.address`               | String         | The reply-to email address.                                                                      |
| `replyToOptions.userId`                | Integer        | The user ID of the reply to sender. This field isn’t editable.                                   |
| `replyToOptions.prospectCustomFieldId` | Integer        | The ID of the prospect custom field that contains the reply to value. This field isn’t editable. |
| `replyToOptions.accountCustomFieldId`  | Integer        | The ID of the account custom field that contains the reply to value. This field isn’t editable.  |

## One to One Email Create

Send an email to a single prospect following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post). You can specify the prospect by Account Engagement ID.

**note:** For List Email Send, refer to [List Email Create](https://developer.salesforce.com/docs/marketing/pardot/guide/list-email-v5.md#list-email-create).

Example Request

```bash
POST /api/v5/objects/emails?fields=id,name,subject,htmlMessage,textMessage,campaignId,sentAt,trackerDomainId,emailTemplateId,folderId,type,replyToOptions.type,senderOptions.type,clientType,createdById,updatedById,createdAt,updatedAt HTTP/1.1
Host: pi.pardot.com
Pardot-Business-Unit-Id: <business-unit-id>
Authorization: Bearer <access-token>

{
    "name": "New One to One Email",
    "subject": "Greetings",
    "htmlMessage": "<html><head></head><body>hello, goodbye. %%unsubscribe%%</body></html>",
    "textMessage": "hello, %%unsubscribe%%",
    "campaignId" : 1001,
    "prospectId": 5,
    "folderId" : 500,
    "trackerDomainId": 5,
    "scheduledTime" : "2034-07-25T14:01:17-04:00",
    "isOperational": false,
    "emailTemplateId": 22,
    "senderOptions" : [
        {
            "type" : "account_owner"
        },
        {
            "type" : "general_user",
            "name" : "Marketing Team",
            "address" : "test@example.com"
        },
        {
            "type" : "specific_user",
            "userId" : 10000
        }
    ],
    "replyToOptions" : [
        {
            "type" : "general_address",
            "address" : "test@test.com"
        }
    ]
}
```

A successful request returns an HTTP 201 response. The response lists the fields that were specified in the request.

## Email Read

Retrieve a single email following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get). To understand how data is passed, review [Data Types](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.html#data-types).

Example Request

```bash
GET /api/v5/objects/emails/10000?fields=id,name,subject,clientType,prospectId,listEmailId HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
{
  "id": 10000,
  "clientType": "Builder",
  "listEmailId": 12345,
  "name": "Event",
  "prospectId": 9000,
  "subject": "You're Invited to Our Event"
}
```

## Email Query

Retrieve a collection of emails by using the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). To understand how data is passed, review [Data Types](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.html#data-types).

### Sortable Fields

- `id`
- `sentAt`
- `prospectId`

### Filtering Results

When you execute a query, these parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When you specify more than one parameter, the results only include records that match all of the parameters.

| **Parameter**                     | **Description**                                                                               |
| --------------------------------- | --------------------------------------------------------------------------------------------- |
| `id`                              | Returns any email where the ID is equal to the given integer value.                           |
| `idList`                          | Returns any email where the ID is included in the given list of values.                       |
| `idGreaterThan`                   | Returns any email where the ID is greater than the specified value, non-inclusive.            |
| `idGreaterThanOrEqualTo`          | Returns any email where the ID is greater than or equal to the specified value.               |
| `idLessThan`                      | Returns any email where the ID is less than the specified value, non-inclusive.               |
| `idLessThanOrEqualTo`             | Returns any email where the ID is less than or equal to the specified value.                  |
| `prospectId`                      | Returns any email where the Prospect ID is equal to the given integer value.                  |
| `prospectIdGreaterThan`           | Returns any email where the Prospect ID is greater than the specified value, non-inclusive.   |
| `prospectIdGreaterThanOrEqualTo`  | Returns any email where the Prospect ID is greater than or equal to the specified value.      |
| `prospectIdLessThan`              | Returns any email where the Prospect ID is less than the specified value, non-inclusive.      |
| `prospectIdLessThanOrEqualTo`     | Returns any email where the Prospect ID is less than or equal to the specified value.         |
| `listEmailId`                     | Returns any email where the List Email ID is equal to the given integer value.                |
| `listEmailIdGreaterThan`          | Returns any email where the List Email ID is greater than the specified value, non-inclusive. |
| `listEmailIdGreaterThanOrEqualTo` | Returns any email where the List Email ID is greater than or equal to the specified value.    |
| `listEmailIdLessThan`             | Returns any email where the List Email ID is less than the specified value, non-inclusive.    |
| `listEmailIdLessThanOrEqualTo`    | Returns any email where the List Email ID is less than or equal to the specified value.       |
| `sentAt`                          | Returns any email where SentAt is equal to the given datetime value.                          |
| `sentAtAfter`                     | Returns any email where SentAt is after the given datetime value, non-inclusive.              |
| `sentAtAfterOrEqualTo`            | Returns any email where SentAt is after or equal to the given datetime value.                 |
| `sentAtBefore`                    | Returns any email where SentAt is before the given datetime value, non-inclusive.             |
| `sentAtBeforeOrEqualTo`           | Returns any email where SentAt is before or equal to the given datetime value.                |

```bash
GET /api/v5/objects/emails?fields=id,clientType,prospectId,listEmailId&listEmailId=12345
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json

"values": [
        {
            "id": 10000,
            "clientType": "Web",
            "listEmailId": 12345,
            "prospectId": 9000
        },
        {
            "id": 34567,
            "clientType": "Web",
            "listEmailId": 12345,
            "prospectId": 20000
        },
        {
            "id": 56789,
            "clientType": "Web",
            "listEmailId": 12345,
            "prospectId": 50000
        }
]
```

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the Email object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST `https://pi.pardot.com/api/v5/objects/emails/1000/do/addTag`
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "tagId": 100
}
```

Example Response

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 610,
    "createdAt": "2024-09-23T18:26:49-04:00",
    "createdById": 250,
    "objectId": 1000,
    "objectType": "email",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from an Email object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/emails/1000/do/removeTag
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "tagId": 100
}
```

Example Response

Returns code `204 no content`.

## Copy to CMS

Copy a sent email to your Salesforce CMS Marketing workspace.

Example Request

```
POST https://pi.pardot.com/api/v5/objects/emails/1000/do/copyToCms
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "ids": [1, 2]
}
```

Example Response

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "numRecordsQueued": 2
}
```
