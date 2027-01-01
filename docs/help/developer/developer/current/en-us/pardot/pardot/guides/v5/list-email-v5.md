---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79db1bb91c77449660ac40d3d6c0f6dc9bd1bc0eab9b8660f0182d32bde550cf
title: List Email Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/list-email-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/list-email-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8441d5b28a35da8c4b1e4ebdda8adb4c60b995621abb872f5743b620195749a
products:
  - Marketing Cloud Account Engagement
---
# List Email Object

A list email is a single email sent to a recipient list.

Learn more about list emails in [Salesforce Help](https://help.salesforce.com/s/articleView?id=sf.pardot_send_list_email.htm).

The API to access the List Email object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                   | **Ability Requirements**                           |
| ------------- | ------------- | ---------------------------------------------------------------- | -------------------------------------------------- |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/list-emails?<params>`      | Marketing > Emails > Emails > Send To List ability |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/list-emails/<id>?<params>` | Marketing > Emails > Emails > View ability         |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/list-emails?<params>`      | Marketing > Emails > Emails > View ability         |
| Statistics    | `GET`         | `https://pi.pardot.com/api/v5/objects/list-emails/<id>/stats`    | Marketing > Emails > Emails > View Report ability  |

## Fields

### Required Editable Fields

| **Field**          | **Type** | **Description**                                                                                                                      |
| ------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `name`             | String   | The name of the object for identification in Account Engagement.                                                                     |
| `campaignId`       | Integer  | The ID of the campaign related to this object.                                                                                       |
| `recipientListIds` | Array    | An array of IDs of the recipient lists. The email is sent to all users on the specified lists. Write-Only field on create operation. |

### Optional Editable Fields

| **Field**            | **Type**                                     | **Description**                                                                                                                                                                                                                                          |
| -------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `subject`            | String                                       | The list email subject.                                                                                                                                                                                                                                  |
| `textMessage`        | String                                       | The text content of the email's message. This field isn’t queryable.                                                                                                                                                                                     |
| `htmlMessage`        | String                                       | The HTML content of the email's message. This field isn’t queryable.                                                                                                                                                                                     |
| `senderOptions`      | [Sender Options[]](#senderoptions-fields)    | An array of the sender options.                                                                                                                                                                                                                          |
| `replyToOptions`     | [Reply To Options[]](#replytooptions-fields) | An array of the reply to address options.                                                                                                                                                                                                                |
| `scheduledTime`      | DateTime                                     | The ISO 8601 date and time to send the email. Write-Only field on create operation.                                                                                                                                                                      |
| `isOperational`      | Boolean                                      | When `true`, the email is sent to the prospect regardless of opt-out status. Your account must have [Operational Email Sending](https://help.salesforce.com/s/articleView?id=sf.pardot_operational_email_enable.htm&type=5) enabled to use this setting. |
| `emailTemplateId`    | Integer                                      | The ID of the email template used for the list email.                                                                                                                                                                                                    |
| `trackerDomainId`    | Integer                                      | The ID of the tracker domain used for the list email.                                                                                                                                                                                                    |
| `suppressionListIds` | Array                                        | An array of IDs of the suppression lists. The email isn’t sent to any user on the suppression lists. Write-Only field on create operation.                                                                                                               |
| `folderId`           | Integer                                      | The ID of the folder containing this object.                                                                                                                                                                                                             |

### Read-Only Fields

| **Field**          | **Type**                               | **Description**                                                                                                                                                                                    |
| ------------------ | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`               | Integer                                | The ID of the list email.                                                                                                                                                                          |
| `isPaused`         | Boolean                                | True if the email send is paused.                                                                                                                                                                  |
| `isSent`           | Boolean                                | True if the email has been sent.                                                                                                                                                                   |
| `isDeleted`        | Boolean                                | True if the object is in the recycle bin in Account Engagement.                                                                                                                                    |
| `clientType`       | String                                 | The type of client that was used to send the email. The value is `Builder` if the email was sent using the Lightning Email Builder, or `Web` if it was sent using the legacy Pardot email builder. |
| `createdById`      | Integer                                | The ID of the user who created this object.                                                                                                                                                        |
| `updatedById`      | Integer                                | The ID of the user who last updated this object.                                                                                                                                                   |
| `createdAt`        | DateTime                               | Creation time of the list email.                                                                                                                                                                   |
| `updatedAt`        | DateTime                               | Last update time of the list email.                                                                                                                                                                |
| `sentAt`           | DateTime                               | The date and time when the list email was sent.                                                                                                                                                    |
| `operationalEmail` | Boolean                                | Deprecated. Use [isOperational](#optional-editable-fields) instead. True if the email is operational.                                                                                              |
| `recipientLists`   | [Recipient Lists[]](list-v5.md)        | An array of the lists used for this list email.                                                                                                                                                    |
| `suppressionLists` | [Suppression Lists[]](list-v5.md)      | An array of the lists used as suppression lists for the list email.                                                                                                                                |
| `createdBy`        | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                     | User object representing the user who created this object. See documentation for User for fields.                                                                                                  |
| `updatedBy`        | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                     | User object representing the user who last updated this object. See documentation for User for fields.                                                                                             |
| `campaign`         | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md)             | Campaign object representing the campaign that was set on Create. See documentation for Campaign for fields.                                                                                       |
| `folder`           | [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md)                 | JSON object representing the folder for this object. See documentation for Folder for fields.                                                                                                      |
| `trackerDomain`    | [Tracker Domain](https://developer.salesforce.com/docs/marketing/pardot/guide/tracker-domain-v5.md) | Tracker Domain object representing the tracker domain associated with this object. See documentation for Tracker Domain for fields.                                                                |
| `type`             | Enum                                   | The content type of the email. Possible values are `html` (Read and Query only), `text`, and `htmlAndText`.                                                                                        |

### senderOptions Fields

| **Field Name**                        | **Data Type**  | **Description**                                                                                                                                                                                          |
| ------------------------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `senderOptions.type`                  | Enum`<string>` | The sending user type. Can be `general_user`, `specific_user`, `assigned_user` or `account_owner`. When performing read or query, `account_custom_field` and `prospect_custom_field` are also available. |
| `senderOptions.address`               | String         | The sending email address.                                                                                                                                                                               |
| `senderOptions.name`                  | String         | The name of the sender.                                                                                                                                                                                  |
| `senderOptions.userId`                | Integer        | The user ID of the sender.                                                                                                                                                                               |
| `senderOptions.prospectCustomFieldId` | Integer        | The ID of the prospect custom field that contains the sender value.                                                                                                                                      |
| `senderOptions.accountCustomFieldId`  | Integer        | The ID of the account custom field that contains the sender value.                                                                                                                                       |

### replyToOptions Fields

| **Field Name**                         | **Data Type**  | **Description**                                                                                                                                                                                              |
| -------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `replyToOptions.type`                  | Enum`<string>` | The reply to user type. Can be `general_address`, `specific_user`, `assigned_user` or `account_owner`. When performing read or query, `account_custom_field` and `prospect_custom_field` are also available. |
| `replyToOptions.address`               | String         | The reply-to email address.                                                                                                                                                                                  |
| `replyToOptions.userId`                | Integer        | The user ID of the reply to sender.                                                                                                                                                                          |
| `replyToOptions.prospectCustomFieldId` | Integer        | The ID of the prospect custom field that contains the reply to value. This field isn’t editable.                                                                                                             |
| `replyToOptions.accountCustomFieldId`  | Integer        | The ID of the account custom field that contains the reply to value. This field isn’t editable.                                                                                                              |

## List Email Create

Send an email to every prospect on the specified list following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post).

Example Request

```bash
POST /api/v5/objects/list-emails?fields=id,name,subject,htmlMessage,textMessage,campaignId,sentAt,isOperational,trackerDomainId,emailTemplateId,folderId,type,isPaused,isSent,isDeleted,replyToOptions.type,senderOptions.type,clientType,createdById,updatedById,createdAt,updatedAt HTTP/1.1
Host: pi.pardot.com
Pardot-Business-Unit-Id: <business-unit-id>
Authorization: Bearer <access-token>

{
    "name": "New List Email",
    "subject": "Greetings",
    "htmlMessage": "<html><head></head><body>hello, goodbye. %%unsubscribe%%</body></html>",
    "textMessage": "hello, %%unsubscribe%%",
    "campaignId" : 1001,
    "folderId" : 500,
    "trackerDomainId": 5,
    "scheduledTime" : "2034-07-25T14:01:17-04:00",
    "recipientListIds" : [5],
    "suppressionListIds" : [6],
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
            "type" : "specific_user",
            "userId" : 10000
        },
        {
            "type" : "general_address",
            "address" : "test@test.com"
        }
    ]
}
```

A successful request returns an HTTP 201 response. The response lists the fields that were specified in the request.

## List Email Read

Retrieve a single list email following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/list-emails/1000?fields=id,name,subject,htmlMessage,textMessage,campaignId,isPaused,isSent,isDeleted,replyToOptions.type,replyToOptions.address,senderOptions.type,senderOptions.name,senderOptions.address,clientType,createdById,updatedById,createdAt,updatedAt,sentAt,isOperational,trackerDomainId,emailTemplateId,recipientLists.id,recipientLists.name,recipientLists.description,recipientLists.title,recipientLists.isDeleted,recipientLists.isDynamic,recipientLists.isPublic,recipientLists.isSalesforceVisible,recipientLists.createdById,recipientLists.updatedById,recipientLists.createdAt,recipientLists.updatedAt,recipientLists.folderId,recipientLists.campaignId,suppressionLists.id,suppressionLists.name,suppressionLists.description,suppressionLists.title,suppressionLists.isDeleted,suppressionLists.isDynamic,suppressionLists.isPublic,suppressionLists.isSalesforceVisible,suppressionLists.createdById,suppressionLists.updatedById,suppressionLists.createdAt,suppressionLists.updatedAt,suppressionLists.folderId,suppressionLists.campaignId HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <token>
```

Example response:

```json
{
  "id": 1000,
  "campaignId": 2000,
  "clientType": "Web",
  "createdAt": "2015-10-12T13:11:27+09:00",
  "createdById": 1,
  "emailTemplateId": null,
  "htmlMessage": "<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"en\" lang=\"en\"><head><meta http-equiv=\"Content-Type\" content=\"text/html;\" /><title>Email Newsletter</title></head><body style=\"font-family: Helvetica, Arial, sans-serif; font-size: 12px\">\nMy HTML Content</body></html>",
  "isDeleted": false,
  "isPaused": false,
  "isSent": true,
  "name": "Fall Signup",
  "isOperational": false,
  "recipientLists": [
    {
      "id": 3000,
      "campaignId": null,
      "createdAt": "2015-10-11T12:24:47+09:00",
      "createdById": 1,
      "description": null,
      "folderId": 4820,
      "isDeleted": false,
      "isDynamic": false,
      "isPublic": false,
      "isSalesforceVisible": false,
      "name": "Fall Training Candidates",
      "title": null,
      "updatedAt": "2015-10-11T12:25:04+09:00",
      "updatedById": 1
    }
  ],
  "replyToOptions": null,
  "senderOptions": [
    {
      "address": "lenoxsoft@example.com",
      "name": "LenoxSoft",
      "type": "general_user"
    }
  ],
  "sentAt": "2015-10-12T22:05:00+09:00",
  "subject": "Fall Training",
  "suppressionLists": null,
  "textMessage": "My text content\n\n",
  "trackerDomainId": null,
  "updatedAt": "2015-10-12T22:58:57+09:00",
  "updatedById": 1
}
```

## List Email Query

Retrieving a collection of list emails follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

Example request:

```bash
GET /api/v5/objects/list-emails?fields=id,name,subject,campaignId,isPaused,isSent,isDeleted,clientType,createdById,updatedById,createdAt,updatedAt,sentAt,isOperational,trackerDomainId,emailTemplateId,replyToOptions.address,senderOptions.address HTTP/1.1
Authorization: Bearer <token>
Host: pi.pardot.com
```

Example response:

```json
{
  "nextPageToken": null,
  "nextPageUrl": null,
  "values": [
    {
      "id": 64610046,
      "campaignId": 648,
      "clientType": "Web",
      "createdAt": "2015-08-29T03:58:33+09:00",
      "createdById": 1,
      "emailTemplateId": 11548,
      "isDeleted": false,
      "isPaused": false,
      "isSent": true,
      "name": "Test",
      "isOperational": false,
      "replyToOptions": null,
      "senderOptions": [
        {
          "address": "marketer@example.com"
        },
        {
          "address": null
        }
      ],
      "sentAt": "2015-08-29T03:59:32+09:00",
      "subject": "Subject",
      "trackerDomainId": null,
      "updatedAt": "2015-08-29T04:37:18+09:00",
      "updatedById": 1
    },
    {
      "id": 64610168,
      "campaignId": 648,
      "clientType": "Web",
      "createdAt": "2015-08-29T04:08:39+09:00",
      "createdById": 1,
      "emailTemplateId": 11548,
      "isDeleted": false,
      "isPaused": false,
      "isSent": true,
      "name": "Test 2",
      "isOperational": false,
      "replyToOptions": null,
      "senderOptions": [
        {
          "address": "admin@example.com"
        },
        {
          "address": null
        }
      ],
      "sentAt": "2015-08-29T04:09:34+09:00",
      "subject": "Subject",
      "trackerDomainId": null,
      "updatedAt": "2015-08-29T04:37:18+09:00",
      "updatedById": 1
    }
  ]
}
```

### Sortable Fields

When executing a query, the following fields can be specified. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `createdAt`
- `updatedAt`
- `sentAt`

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| `id`                       | Returns any list emails where ID is equal to the given integer value.                      |
| `idList`                   | Returns any list emails where ID is included in the given list of values.                  |
| `idGreaterThan`            | Returns any list emails where ID is greater than the specified value, non-inclusive.       |
| `idGreaterThanOrEqualTo`   | Returns any list emails where ID is greater than or equal to the specified value.          |
| `idLessThan`               | Returns any list emails where ID is less than the specified value, non-inclusive.          |
| `idLessThanOrEqualTo`      | Returns any list emails where ID is less than or equal to the specified value.             |
| `createdAt`                | Returns any list emails where CreatedAt is equal to the given datetime value.              |
| `createdAtAfter`           | Returns any list emails where CreatedAt is after the given datetime value, non-inclusive.  |
| `createdAtAfterOrEqualTo`  | Returns any list emails where CreatedAt is after or equal to the given datetime value.     |
| `createdAtBefore`          | Returns any list emails where CreatedAt is before the given datetime value, non-inclusive. |
| `createdAtBeforeOrEqualTo` | Returns any list emails where CreatedAt is before or equal to the given datetime value.    |
| `updatedAt`                | Returns any list emails where UpdatedAt is equal to the given datetime value.              |
| `updatedAtAfter`           | Returns any list emails where UpdatedAt is after the given datetime value, non-inclusive.  |
| `updatedAtAfterOrEqualTo`  | Returns any list emails where UpdatedAt is after or equal to the given datetime value.     |
| `updatedAtBefore`          | Returns any list emails where UpdatedAt is before the given datetime value, non-inclusive. |
| `updatedAtBeforeOrEqualTo` | Returns any list emails where UpdatedAt is before or equal to the given datetime value.    |
| `sentAt`                   | Returns any list emails where SentAt is equal to the given datetime value.                 |
| `sentAtAfter`              | Returns any list emails where SentAt is after the given datetime value, non-inclusive.     |
| `sentAtAfterOrEqualTo`     | Returns any list emails where SentAt is after or equal to the given datetime value.        |
| `sentAtBefore`             | Returns any list emails where SentAt is before the given datetime value, non-inclusive.    |
| `sentAtBeforeOrEqualTo`    | Returns any list emails where SentAt is before or equal to the given datetime value.       |

## List Email Statistics

Request statistical information for a list email, such as the number of clicks, opens, and opt-outs.

Example request:

```bash
GET /api/v5/objects/list-emails/1000/stats HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <token>
```

Example response:

```json
{
  "clickOpenRatio": 0,
  "clickThroughRate": 1.9047,
  "delivered": 21651,
  "deliveryRate": 0.5225,
  "hardBounced": 13692,
  "listEmailId": 1000,
  "opens": 0,
  "opensRate": 0,
  "optOutRate": 0.5318,
  "optOuts": 11513,
  "sent": 41434,
  "softBounced": 7603,
  "spamComplaintRate": 0,
  "spamComplaints": 0,
  "totalClicks": 41239,
  "uniqueClickThroughRate": 0.7723,
  "uniqueClicks": 16722,
  "uniqueOpens": 0
}
```
