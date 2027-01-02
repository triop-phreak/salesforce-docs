---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c7dde90441a033f0abaa09ef1634ed1051f7deb108bb51cc70f07f878de9019
title: Email Template Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/email-template-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/email-template-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adf93f807fb75413d45cbb5f4db8d0aa862a47abfae679cc513eac4f74597779
products:
  - Marketing Cloud Account Engagement
---
# Email Template Object

Use an email template to design a reusable email layout for your engagement programs, autoresponders, one-to-one emails, and list emails. Learn about email templates in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_email_templates.htm).

The API to access the email template object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                           | **Ability Requirements**                                                                           |
| ------------- | ------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/email-templates?<params>`          | Marketing > Emails > Email Templates > Create ability                                              |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/email-templates/<id>?<params>`     | Marketing > Emails > Email Templates > View ability                                                |
| Update        | `PATCH`       | `https://pi.pardot.com/api/v5/objects/email-templates/<id>?<params>`     | Marketing > Emails > Email Templates > Create ability                                              |
| Delete        | `DELETE`      | `https://pi.pardot.com/api/v5/objects/email-templates/<id>`              | Marketing > Emails > Email Templates > Delete ability                                              |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/email-templates?<params>`          | Marketing > Emails > Email Templates > View ability                                                |
| Add Tag       | `POST`        | `https://pi.pardot.com/api/v5/objects/email-templates/<id>/do/addTag`    | Marketing > Emails > Email Templates > Create AND Marketing > Segmentation > Tags > Create ability |
| Remove Tag    | `POST`        | `https://pi.pardot.com/api/v5/objects/email-templates/<id>/do/removeTag` | Marketing > Emails > Email Templates > Create AND Marketing > Segmentation > Tags > Create ability |

## Fields

### Required Editable Fields

| **Field**              | **Type**                                  | **Description**                                                                                                                                                                      |
| ---------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`                 | String                                    | Name of the email template.                                                                                                                                                          |
| `subject`              | String                                    | Subject line for the email template.                                                                                                                                                 |
| `isOneToOneEmail`      | Boolean                                   | If True, the template is available for one-to-one emails.                                                                                                                            |
| `isAutoResponderEmail` | Boolean                                   | If True, the template is available for autoresponder emails.                                                                                                                         |
| `isDripEmail`          | Boolean                                   | If True, the template is available for Engagement Programs.                                                                                                                          |
| `isListEmail`          | Boolean                                   | If True, the template is available for list emails.                                                                                                                                  |
| `textMessage`          | String                                    | The text content of the template's message. This field isn’t queryable.                                                                                                              |
| `htmlMessage`          | String                                    | The HTML content of the template's message. This field isn’t queryable.                                                                                                              |
| `senderOptions`        | [Sender Options[]](#senderoptions-fields) | An array of sender options. Values are `general_user`, `specific_user`, `account_owner`, `prospect_custom_field` (Read and Query only), `account_custom_field` (Read and Query only) |
| `trackerDomainId`      | Integer                                   | The ID of the tracker domain associated with this object.                                                                                                                            |
| `folderId`             | Integer                                   | ID of the folder containing this object.                                                                                                                                             |
| `type`                 | Enum                                      | The content type of the email. Possible values are `html` (Read and Query only), `text`, and `htmlAndText`.                                                                          |
| `campaignId`           | Integer                                   | The ID of the campaign associated with this object.                                                                                                                                  |

### Optional Editable Fields

| **Field**        | **Type**                                     | **Description**                                                                                                                                                                                   |
| ---------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `replyToOptions` | [Reply To Options[]](#replytooptions-fields) | An array of reply to address options. Values are `general_address`, `specific_user`, `account_owner`, `prospect_custom_field` (Read and Query only), `account_custom_field` (Read and Query only) |

### Read-Only Fields

| **Field**                | **Type**                               | **Description**                                                                                                                            |
| ------------------------ | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `id`                     | Integer                                | ID of the email template.                                                                                                                  |
| `isDeleted`              | Boolean                                | True if the object is in the recycle bin in Account Engagement.                                                                            |
| `createdAt`              | Datetime                               | Time the email template was created; reported in API user's timezone.                                                                      |
| `updatedAt`              | Datetime                               | Time the email template last updated; reported in API user's timezone.                                                                     |
| `createdById`            | Integer                                | ID of the user who created this object.                                                                                                    |
| `updatedById`            | Integer                                | ID of the user who last updated this object.                                                                                               |
| `createdBy`              | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                   | User object representing the user who created this object. See documentation for User for fields.                                          |
| `updatedBy`              | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                   | User object representing the user who last updated this object. See documentation for User for fields.                                     |
| `campaign`               | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md)             | Campaign object representing the campaign that was set on Create. See documentation for Campaign for fields.                               |
| `folder`                 | [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md)                 | JSON object representing the folder for this object. See documentation for Folder for fields.                                              |
| `trackerDomain`          | [Tracker Domain](https://developer.salesforce.com/docs/marketing/pardot/guide/tracker-domain-v5.md) | Tracker Domain object representing the tracker domain associated with the email template. See documentation for Tracker Domain for fields. |
| `tagReplacementLanguage` | Enum                                   | Merge language of the email template. Can be `"pml"`, `"hml"`, or `"undetermined"`.                                                        |

### senderOptions Fields

| **Field Name**                        | **Data Type** | **Description**                                                                                                                                                                                          |
| ------------------------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `senderOptions.type`                  | Enum          | The sending user type. Can be `general_user`, `specific_user`, `assigned_user` or `account_owner`. When performing read or query, `account_custom_field` and `prospect_custom_field` are also available. |
| `senderOptions.address`               | String        | The sending email address.                                                                                                                                                                               |
| `senderOptions.name`                  | String        | The name of the sender.                                                                                                                                                                                  |
| `senderOptions.userId`                | Integer       | The user ID of the sender.                                                                                                                                                                               |
| `senderOptions.prospectCustomFieldId` | Integer       | The ID of the prospect custom field that contains the sender value. Only available on read and query.                                                                                                    |
| `senderOptions.accountCustomFieldId`  | Integer       | The ID of the account custom field that contains the sender value. Only available on read and query.                                                                                                     |

### replyToOptions Fields

| **Field Name**                         | **Data Type** | **Description**                                                                                                                                                                                              |
| -------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `replyToOptions.type`                  | Enum          | The reply to user type. Can be `general_address`, `specific_user`, `assigned_user` or `account_owner`. When performing read or query, `account_custom_field` and `prospect_custom_field` are also available. |
| `replyToOptions.address`               | String        | The reply-to email address.                                                                                                                                                                                  |
| `replyToOptions.userId`                | Integer       | The user ID of the reply to sender.                                                                                                                                                                          |
| `replyToOptions.prospectCustomFieldId` | Integer       | The ID of the prospect custom field that contains the reply to value.                                                                                                                                        |
| `replyToOptions.accountCustomFieldId`  | Integer       | The ID of the account custom field that contains the reply to value.                                                                                                                                         |

## Email Template Create

Create a single email template following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post).

**note:** When the Create request succeeds, the email template is considered Published and skips the Draft state.

Example Request

```bash
POST /api/v5/objects/email-templates?fields=id,name,htmlMessage,textMessage,isOneToOneEmail,isDeleted,isAutoResponderEmail,isDripEmail,isListEmail,subject,type,createdAt,updatedAt,createdById,updatedById,trackerDomainId,campaignId,folderId HTTP/1.1
Host: pi.pardot.com
Pardot-Business-Unit-Id: <business-unit-id>
Authorization: Bearer <access-token>

{
    "name": "New Email Template",
    "subject": "Greetings",
    "type": "htmlAndText",
    "htmlMessage": "<html><head></head><body>hello, goodbye. %%unsubscribe%%</body></html>",
    "textMessage": "hello, %%unsubscribe%%",
    "campaignId" : 1001,
    "folderId" : 500,
    "isAutoResponderEmail" : false,
    "isDripEmail" : false,
    "isListEmail" : true,
    "isOneToOneEmail" : false,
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

## Email Template Read

Retrieve a single email template following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example Request

```bash
GET /api/v5/objects/email-templates/20587?fields=id,name,textMessage,isOneToOneEmail,isDeleted,isAutoResponderEmail,isDripEmail,isListEmail,subject,type,updatedAt,createdById,updatedById
Host: pi.pardot.com
Pardot-Business-Unit-Id: <business-unit-id>
Authorization: Bearer <access-token>
```

Example Response

```json
{
  "id": 20587,
  "campaignId": 28215,
  "createdById": 2479182,
  "isAutoResponderEmail": true,
  "isDeleted": false,
  "isDripEmail": true,
  "isListEmail": true,
  "isOneToOneEmail": false,
  "name": "Competitive Landscape",
  "subject": "How Does LenoxSoft Compare?",
  "textMessage": "The new generation of accounting software.\nLead with LenoxSoft.\n\n%%first_name%%,\nLenoxSoft was built with %%company%% in mind, and offers a full-featured suite of accounting and expense management tools to help keep your business humming.",
  "type": "htmlandtext",
  "updatedAt": "2021-05-18T16:59:40-07:00",
  "updatedById": 2479182
}
```

## Email Template Update

Updates an email template following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#delete-using-delete).

**note:** After the Update request succeeds, the email template is considered Published and skips the Draft state.

Example Request

```bash
PATCH /api/v5/objects/email-templates/:100?fields=id,name,htmlMessage,textMessage,isOneToOneEmail,isDeleted,isAutoResponderEmail,isDripEmail,isListEmail,subject,type,createdAt,updatedAt,createdById,updatedById,trackerDomainId,campaignId,folderId
Host: pi.pardot.com
Pardot-Business-Unit-Id: <business-unit-id>
Authorization: Bearer <access-token>

{
    "name": "Updated Email Template",
    "subject": "Updated Greetings",
    "type": "htmlAndText",
    "htmlMessage": "<html><head></head><body>Updated Text %%unsubscribe%%</body></html>",
    "textMessage": "hello, %%unsubscribe%%",
    "campaignId" : 1001,
    "folderId" : 500,
    "isAutoResponderEmail" : false,
    "isDripEmail" : false,
    "isListEmail" : true,
    "isOneToOneEmail" : false,
    "senderOptions" : [
        {
            "type" : "account_owner"
        },
        {
            "type" : "general_user",
            "name" : "Updated User Name",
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

Example Response

Responds with `200 OK` and returns any fields specified in the request.

## Email Template Delete

Deletes an email template following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#delete-using-delete).

Example Request

```bash
DELETE /api/v5/objects/email-templates/65231
Pardot-Business-Unit-Id: <business-unit-id>
Authorization: Bearer <access-token>
```

Example Response

Returns code `204 no content`.

## Email Template Query

Retrieve a collection of email templates following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example Request

```bash
GET /api/v5/objects/email-templates?fields=id,name,isOneToOneEmail,isAutoResponderEmail,isDripEmail,isListEmail
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
HTTP/1.1 200 OK
Content-Type: application/json
"values": [
        {
            "id": 20583,
            "isAutoResponderEmail": true,
            "isDripEmail": true,
            "isListEmail": true,
            "isOneToOneEmail": false,
            "name": "Blog Post Highlights"
        },
        {
            "id": 20585,
            "isAutoResponderEmail": true,
            "isDripEmail": true,
            "isListEmail": true,
            "isOneToOneEmail": true,
            "name": "Client Case Study"
        },
        {
            "id": 20587,
            "isAutoResponderEmail": true,
            "isDripEmail": true,
            "isListEmail": true,
            "isOneToOneEmail": false,
            "name": "Competitive Landscape"
        }
]
```

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

| **Parameter** | **Description**                                                        |
| ------------- | ---------------------------------------------------------------------- |
| `id`          | ID of the email template.                                              |
| `createdAt`   | Time the email template was created; reported in API user's timezone.  |
| `updatedAt`   | Time the email template last updated; reported in API user's timezone. |

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`                       | Returns any email templates where ID is equal to the given integer value.                           |
| `idList`                   | Returns any email templates where ID is included in the given list of values.                       |
| `idGreaterThan`            | Returns any email templates where ID is greater than the specified value, non-inclusive.            |
| `idGreaterThanOrEqualTo`   | Returns any email templates where ID is greater than or equal to the specified value.               |
| `idLessThan`               | Returns any email templates where ID is less than the specified value, non-inclusive.               |
| `idLessThanOrEqualTo`      | Returns any email templates where ID is less than or equal to the specified value.                  |
| `name`                     | Returns any email templates where Name is equal to the given string value.                          |
| `createdAt`                | Returns any email templates where CreatedAt is equal to the given datetime value.                   |
| `createdAtAfter`           | Returns any email templates where CreatedAt is after the given datetime value, non-inclusive.       |
| `createdAtAfterOrEqualTo`  | Returns any email templates where CreatedAt is after or equal to the given datetime value.          |
| `createdAtBefore`          | Returns any email templates where CreatedAt is before the given datetime value, non-inclusive.      |
| `createdAtBeforeOrEqualTo` | Returns any email templates where CreatedAt is before or equal to the given datetime value.         |
| `updatedAt`                | Returns any email templates where UpdatedAt is equal to the given datetime value.                   |
| `updatedAtAfter`           | Returns any email templates where UpdatedAt is after the given datetime value, non-inclusive.       |
| `updatedAtAfterOrEqualTo`  | Returns any email templates where UpdatedAt is after or equal to the given datetime value.          |
| `updatedAtBefore`          | Returns any email templates where UpdatedAt is before the given datetime value, non-inclusive.      |
| `updatedAtBeforeOrEqualTo` | Returns any email templates where UpdatedAt is before or equal to the given datetime value.         |
| `deleted`                  | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |
| `isOneToOne`               | If True, the template is available for one-to-one emails.                                           |

## Email Template Statistics

Request statistical information for an email template, such as the number of clicks, opens, and opt-outs.

Example request:

```bash
GET /api/v5/objects/email-templates/1000/stats HTTP/1.1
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
  "emailTemplateId": 1000,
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

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the Email Template object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/email-templates/1000/do/addTag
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
    "objectType": "email-template",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from an Email Template object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST `https://pi.pardot.com/api/v5/objects/email-templates/1000/do/removeTag`
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "tagId": 100
}
```

Example Response

Returns code `204 no content`.
