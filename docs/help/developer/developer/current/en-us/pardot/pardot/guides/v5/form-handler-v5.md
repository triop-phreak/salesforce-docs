---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33db9466be754953e1c6097f7138d224d2b90d380f82e9c72e18869f0586eab0
title: Form Handler Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/form-handler-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/form-handler-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee3b0859ca26580db0789efb4b7c54ce06b4e515b2932c23016b4f08c3d99ef5
products:
  - Marketing Cloud Account Engagement
---
# Form Handler Object

Form handlers are an alternative to Account Engagement forms. You can use a form handler to integrate your third-party or custom forms with Account Engagement to track submission data.
Learn more about form handlers in [Salesforce Help](https://help.salesforce.com/s/articleView?id=sf.pardot_form_handlers.htm).

The API to access the Form Handler object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                         | **Ability Requirements**                                                                |
| ------------- | ------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/form-handlers`                   | Marketing > Forms > Form Handlers > Create                                              |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/form-handlers/<id>?<params>`     | Marketing > Forms > Form Handlers > View                                                |
| Update        | `PATCH`       | `https://pi.pardot.com/api/v5/objects/form-handlers/<id>`              | Marketing > Forms > Form Handlers > Create                                              |
| Delete        | `DELETE`      | `https://pi.pardot.com/api/v5/objects/form-handlers/<id>`              | Marketing > Forms > Form Handlers > Delete                                              |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/form-handlers?<params>`          | Marketing > Forms > Form Handlers > View                                                |
| Add Tag       | `POST`        | `https://pi.pardot.com/api/v5/objects/form-handlers/<id>/do/addTag`    | Marketing > Forms > Form Handlers > Create AND Marketing > Segmentation > Tags > Create |
| Remove Tag    | `POST`        | `https://pi.pardot.com/api/v5/objects/form-handlers/<id>/do/removeTag` | Marketing > Forms > Form Handlers > Create AND Marketing > Segmentation > Tags > Create |

## Fields

### Required Editable Fields

These fields are required only for the create operation.

| **Field**    | **Type** | **Description**                                              |
| ------------ | -------- | ------------------------------------------------------------ |
| `name`       | String   | Name of the object for identification in Account Engagement. |
| `folderId`   | Integer  | ID of the folder containing this object.                     |
| `campaignId` | Integer  | The ID of the campaign associated with this object.          |

### Optional Editable Fields

| **Field**         | **Type** | **Description**                                                                                                                                                                                                                            |
| ----------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `trackerDomainId` | Integer  | The ID of the tracker domain associated with this object.                                                                                                                                                                                  |
| `isDataForwarded` | Boolean  | When `true`, enables data forwarding to the success location.                                                                                                                                                                              |
| `successLocation` | String   | The URL the user is forwarded to if the submission is successful.                                                                                                                                                                          |
| `errorLocation`   | String   | The URL the user is forwarded to if the submission has an error.                                                                                                                                                                           |
| `isAlwaysEmail`   | Boolean  | When `true`, disables visitor activity throttling and sends autoresponder emails after every submission. Learn more about throttling in [Salesforce Help](https://help.salesforce.com/articleView?id=pardot_forms_disable_throttling.htm). |
| `isCookieless`    | Boolean  | When `true`, the form handler is in Kiosk/Data Entry Mode, and does not cookie browser as a submitted prospect.                                                                                                                            |

### Read-Only Fields

| **Field**       | **Type**                               | **Description**                                                                                                                          |
| --------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `id`            | Integer                                | ID of this object.                                                                                                                       |
| `salesforceId`  | String                                 | Salesforce Id of the object.                                                                                                             |
| `embedCode`     | String                                 | Code to embed this form handler in a webpage.                                                                                            |
| `createdAt`     | DateTime                               | Creation time of this object.                                                                                                            |
| `createdById`   | Integer                                | ID of the user who created the object.                                                                                                   |
| `isDeleted`     | Boolean                                | True if the object is in the Account Engagement recycle bin.                                                                             |
| `updatedById`   | Integer                                | ID of the user who last updated the object.                                                                                              |
| `createdBy`     | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                     | User object representing the user who created the object. See documentation for User for fields.                                         |
| `updatedBy`     | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                     | User object representing the user who last updated the object. See documentation for User for fields.                                    |
| `campaign`      | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md)             | Campaign object representing the campaign that was set on Create. See documentation for Campaign for fields.                             |
| `folder`        | [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md)                 | JSON object representing the folder for this object. See documentation for Folder for fields.                                            |
| `trackerDomain` | [Tracker Domain](https://developer.salesforce.com/docs/marketing/pardot/guide/tracker-domain-v5.md) | Tracker Domain object representing the tracker domain associated with the form handler. See documentation for Tracker Domain for fields. |

## Form Handler Create

Create a single form handler following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post).

**tip:** When form handlers are created, an email field is included automatically.

Example request:

```bash
POST /api/v5/objects/form-handlers?fields=id,name,campaignId,folderId HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json
Content-Length: 142

{
  "name": "My New Form Handler",
  "campaignId": 10000,
  "isDataForwarded": false,
  "trackerDomainId": 555555,
  "folderId": 7777
}
```

Example response:

```json
{
  "id": 30000,
  "campaignId": 10000,
  "folderId": 7777,
  "name": "My Newe Form Handler"
}
```

## Form Handler Read

Retrieve a single form handler object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/form-handlers/<ID>?Fields=id,name,salesforceId,campaignId,embedCode,createdAt,createdById,updatedById,trackerDomainId,isDataForwarded,successLocation,errorLocation,isAlwaysEmail,isCookieless,isNotifyUsers,isNotifyAssigned,isDeleted,folderId,createdBy.username,updatedBy.username,trackerDomain.domain,campaign.id,campaign.name,campaign.folderId,campaign.folder.name,folder.id,folder.name HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
{
  "id": 101,
  "campaign": {
    "id": 300,
    "folder": {
      "name": "Website"
    },
    "folderId": 2000,
    "name": "Website Tracking"
  },
  "campaignId": 1000,
  "createdAt": "2021-11-03T12:07:52-07:00",
  "createdBy": {
    "username": "user@example.com"
  },
  "createdById": 500,
  "embedCode": null,
  "errorLocation": "Referring URL",
  "folder": {
    "id": 2000,
    "name": "Form Handler Folder"
  },
  "folderId": 2000,
  "isAlwaysEmail": false,
  "isCookieless": false,
  "isDataForwarded": false,
  "isDeleted": false,
  "isNotifyAssigned": false,
  "isNotifyUsers": false,
  "name": "My Newest Form Handler",
  "salesforceId": null,
  "successLocation": "Referring URL",
  "trackerDomain": {
    "domain": "www3.example.com"
  },
  "trackerDomainId": 50000,
  "updatedBy": {
    "username": "user@example.com"
  },
  "updatedById": 90000
}
```

## Form Handler Update

Updating a form handler follows the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#update-using-patch).

## Form Handler Delete

Deleting a form handler follows the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#delete-using-delete).

## Form Handler Query

Retrieving a collection of form handlers follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `createdAt`

Example Request

```bash
GET /api/v5/objects/form-handlers?Fields=id,name,campaignId,createdAt,trackerDomainId,isDeleted&orderBy=id HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
"values": [
        {
            "id": 001,
            "campaignId": 3000,
            "createdAt": "2020-11-02T21:00:00-08:00",
            "isDeleted": false,
            "name": "Free Trial Signup",
            "trackerDomainId": null,
        },
        {
            "id": 002,
            "campaignId": 2000,
            "createdAt": "2021-10-28T09:09:05-07:00",
            "isDeleted": false,
            "name": "Grey Guideworks Form Handler",
            "trackerDomainId": null,
        },
]
```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`                       | Returns any form handler where ID is equal to the given integer value.                              |
| `idList`                   | Returns any form handler where ID is included in the given list of values.                          |
| `idGreaterThan`            | Returns any form handler where ID is greater than the specified value, non-inclusive.               |
| `idGreaterThanOrEqualTo`   | Returns any form handler where ID is greater than or equal to the specified value.                  |
| `idLessThan`               | Returns any form handler where ID is less than the specified value, non-inclusive.                  |
| `idLessThanOrEqualTo`      | Returns any form handler where ID is less than or equal to the specified value.                     |
| `name`                     | Returns any form handler where Name is equal to the given string value.                             |
| `createdAt`                | Returns any form handler where CreatedAt is equal to the given datetime value.                      |
| `createdAtAfter`           | Returns any form handler where CreatedAt is after the given datetime value, non-inclusive.          |
| `createdAtAfterOrEqualTo`  | Returns any form handler where CreatedAt is after or equal to the given datetime value.             |
| `createdAtBefore`          | Returns any form handler where CreatedAt is before the given datetime value, non-inclusive.         |
| `createdAtBeforeOrEqualTo` | Returns any form handler where CreatedAt is before or equal to the given datetime value.            |
| `deleted`                  | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example Request

```bash
GET /api/v5/objects/form-handlers?Fields=id,name,campaignId,createdAt,trackerDomainId,isDeleted&createdAtAfter=2021-10-31T00:00:00-07:00 HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
{
  "nextPageToken": null,
  "nextPageUrl": null,
  "values": [
    {
      "id": 1000,
      "campaignId": 30000,
      "createdAt": "2021-11-03T12:06:29-07:00",
      "isDeleted": false,
      "name": "My New Form Handler"
    },
    {
      "id": 1002,
      "campaignId": 30000,
      "createdAt": "2021-11-03T12:07:52-07:00",
      "isDeleted": false,
      "name": "My Newest Form Handler"
    }
  ]
}
```

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the Form Handler object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/form-handlers/1000/do/addTag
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
    "objectType": "form-handler",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from a Form Handler object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/form-handlers/1000/do/removeTag
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "tagId": 100
}
```

Example Response

Returns code `204 no content`.
