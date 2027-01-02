---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caef090ea10564667d6ff8371bb7e1fb562fc82cc3e1b51db1e1de08b42dddd7
title: Dynamic Content Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/dynamic-content-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/dynamic-content-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3607540db12c16488238d278aa512c1f2c14e1cda9f89db0e08e75421098991
products:
  - Marketing Cloud Account Engagement
---
# Dynamic Content Object

Dynamic content personalizes parts of your website based on what you know about a viewer. Learn more about dynamic content in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_content_dynamic_content_parent.htm).

The API to access the dynamic content object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                            | **Ability Requirements**                                                        |
| ------------- | ------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/dynamic-contents/<id>?<params>`     | Content > Dynamic Content > View                                                |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/dynamic-contents?<params>`          | Content > Dynamic Content > View                                                |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/dynamic-contents?<params>`          | Content > Dynamic Content > Create                                              |
| Add Tag       | `POST`        | `https://pi.pardot.com/api/v5/objects/dynamic-contents/<id>/do/addTag`    | Content > Dynamic Content > Create AND Marketing > Segmentation > Tags > Create |
| Remove Tag    | `POST`        | `https://pi.pardot.com/api/v5/objects/dynamic-contents/<id>/do/removeTag` | Content > Dynamic Content > Create AND Marketing > Segmentation > Tags > Create |

## Fields

### Required Fields

| **Field**                   | **Type** | **Description**                                                                                                                                                                                                                                                                                                              |
| --------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                      | String   | Dynamic Content's name. Must be unique.                                                                                                                                                                                                                                                                                      |
| `basedOnProspectApiFieldId` | String   | The name of the Account Engagement prospect field that the Dynamic Content is mapped to. On standard fields the value is the name of the field. For example, "firstName". If mapping to a custom field, the value is the field name followed by \_\_c. For example, the custom field "foodChoice" becomes "foodChoice\_\_c". |

### Optional Fields

| **Field**         | **Type** | **Description**                                                                                                       |
| ----------------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| `baseContent`     | String   | The default content that shows when the prospect doesn't meet the criteria for a variation.                           |
| `folderId`        | Integer  | ID of the folder containing this object. Uses the asset type's uncategorized folder if not specified on create.       |
| `trackerDomainId` | Integer  | The ID of the tracker domain associated with this object. Uses the default tracker domain if not specified on create. |

### Read-Only Fields

| **Field**                | **Type**                               | **Description**                                                                                                                            |
| ------------------------ | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `id`                     | Integer                                | Account Engagement ID for this dynamic content.                                                                                            |
| `embedCode`              | String                                 | The code used to embed the dynamic content into a web page.                                                                                |
| `embedUrl`               | String                                 | The URL to embed this dynamic content.                                                                                                     |
| `basedOn`                | Enum                                   | The kind field that dynamic content is based on. Values are "default", "custom", "[grade](#grade)", and "score".                           |
| `tagReplacementLanguage` | Enum                                   | Merge language of the dynamic content. Can be `"pml"`, `"hml"`, or `"undetermined"`.                                                       |
| `createdAt`              | DateTime                               | Time the dynamic content was created; reported in API user's timezone.                                                                     |
| `updatedAt`              | DateTime                               | Time the dynamic content was last updated; reporting in API user's timezone.                                                               |
| `isDeleted`              | Boolean                                | When `true`, the object is in the recycle bin in Account Engagement.                                                                       |
| `createdById`            | Integer                                | ID of the user who created this object.                                                                                                    |
| `updatedById`            | Integer                                | ID of the user who last updated this object.                                                                                               |
| `createdBy`              | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                   | User object representing the user who created this object. See documentation for User for fields.                                          |
| `updatedBy`              | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                   | User object representing the user who last updated this object. See documentation for User for fields.                                     |
| `campaign`               | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md)             | Campaign object representing the campaign that was set on Create. See documentation for Campaign for fields.                               |
| `folder`                 | [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md)                 | JSON object representing the folder for this object. See documentation for Folder for fields.                                              |
| `trackerDomain`          | [Tracker Domain](https://developer.salesforce.com/docs/marketing/pardot/guide/tracker-domain-v5.md) | Tracker Domain object representing the tracker domain associated with the email template. See documentation for Tracker Domain for fields. |

## Dynamic Content Read

Retrieve a single dynamic content following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```text
GET /api/v5/objects/dynamic-contents/1?fields=id,name,createdAt,updatedAt,baseContent,basedOn,embedCode,embedUrl
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```text
HTTP/1.1 200 OK
Content-Type: application/json
```

```json
{
  "id": 1000,
  "baseContent": "This is the default content.",
  "basedOn": "grade",
  "createdAt": "2021-11-29T14:31:30-08:00",
  "embedCode": "<script type=\"text/javascript\" src=\"https://www3.lenoxsoft.com/dcjs/10000/500/dc.js\"></script>",
  "embedUrl": "https://www3.lenoxsoft.com/dcjs/1000/500/dc.js",
  "name": "Dynamic Content",
  "updatedAt": "2021-11-29T14:31:30-08:00"
}
```

## Dynamic Content Query

Retrieve a collection of dynamic content following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

### Sortable Fields

- `id`
- `createdAt`
- `updatedAt`

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`                       | Returns any dynamic content where ID is equal to the given integer value.                           |
| `idList`                   | Returns any dynamic content where ID is included in the given list of values.                       |
| `idGreaterThan`            | Returns any dynamic content where ID is greater than the specified value, non-inclusive.            |
| `idGreaterThanOrEqualTo`   | Returns any dynamic content where ID is greater than or equal to the specified value.               |
| `idLessThan`               | Returns any dynamic content where ID is less than the specified value, non-inclusive.               |
| `idLessThanOrEqualTo`      | Returns any dynamic content where ID is less than or equal to the specified value.                  |
| `name`                     | Returns any dynamic content where Name is equal to the given string value.                          |
| `createdAt`                | Returns any dynamic content where CreatedAt is equal to the given datetime value.                   |
| `createdAtAfter`           | Returns any dynamic content where CreatedAt is after the given datetime value, non-inclusive.       |
| `createdAtAfterOrEqualTo`  | Returns any dynamic content where CreatedAt is after or equal to the given datetime value.          |
| `createdAtBefore`          | Returns any dynamic content where CreatedAt is before the given datetime value, non-inclusive.      |
| `createdAtBeforeOrEqualTo` | Returns any dynamic content where CreatedAt is before or equal to the given datetime value.         |
| `updatedAt`                | Returns any dynamic content where UpdatedAt is equal to the given datetime value.                   |
| `updatedAtAfter`           | Returns any dynamic content where UpdatedAt is after the given datetime value, non-inclusive.       |
| `updatedAtAfterOrEqualTo`  | Returns any dynamic content where UpdatedAt is after or equal to the given datetime value.          |
| `updatedAtBefore`          | Returns any dynamic content where UpdatedAt is before the given datetime value, non-inclusive.      |
| `updatedAtBeforeOrEqualTo` | Returns any dynamic content where UpdatedAt is before or equal to the given datetime value.         |
| `deleted`                  | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example Request

```text
GET /api/v5/objects/dynamic-contents?orderBy=id&fields=id,name,updatedAt,basedOn?orderBy=id HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
"values": [
    {
        "id": 1001,
        "basedOn": "grade",
        "name": "Dynamic Content",
        "updatedAt": "2021-11-29T14:31:30-08:00",
    },
    {
        "id": 1002,
        "basedOn": "default",
        "name": "CTO Call to Action Content",
        "updatedAt": "2021-11-30T07:59:34-08:00",
    },
    {
        "id": 1003,
        "basedOn": "custom",
        "name": "VP Content",
        "updatedAt": "2021-11-30T08:00:51-08:00",
    }
]
```

## Dynamic Content Create

Create a single dynamic content following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post).

Example request:

```text
POST /api/v5/objects/dynamic-contents?fields=id,name,folderId,baseContent,basedOn,basedOnProspectApiFieldId,embedCode,embedUrl,createdAt,updatedAt
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

```json
{
  "name": "Dynamic Content API Create",
  "basedOnProspectApiFieldId": "foodChoice__c",
  "baseContent": "This is the default content."
}
```

Example response:

```text
HTTP/1.1 201 OK
Content-Type: application/json
```

```json
{
  "id": 1000,
  "baseContent": "This is the default content.",
  "basedOn": "custom",
  "basedOnProspectApiFieldId": "foodChoice__c",
  "createdAt": "2023-10-04T14:31:30-08:00",
  "embedCode": "<script type=\"text/javascript\" src=\"https://www3.lenoxsoft.com/dcjs/10000/500/dc.js\"></script>",
  "embedUrl": "https://www3.lenoxsoft.com/dcjs/1000/500/dc.js",
  "folderId": 342,
  "name": "Dynamic Content API Create",
  "updatedAt": "2023-10-04T14:31:30-08:00"
}
```

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the Dynamic Content object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/dynamic-contents/1000/do/addTag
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
    "objectType": "dynamic-content",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from a Dynamic Content object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/dynamic-contents/1000/do/removeTag
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
  "tagId": 100
}
```

Example Response

Returns code `204 no content`.

## Enums

The object supports these enums.

### Grade

- `A+`
- `A`
- `A-`
- `B+`
- `B`
- `B-`
- `C+`
- `C`
- `C-`
- `D`
- `F`
