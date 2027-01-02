---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: effdd137fa5b8140c7c28332eeab6c3bd9e1a77329e50aa97ce180a5c3c0a6d9
title: Form Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/form-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/form-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9faa43bad48aff445b68a8f4d5a3e2c553ec95a80b8e64e8ecb5425094a7b2cb
products:
  - Marketing Cloud Account Engagement
---
# Form Object

Use forms to collect visitor information and create identified prospects. Learn more about forms in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_forms.htm).

The API to access the Form object collection follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Supported Operations

| **Operation**       | **HTTP Verb** | **URL Format**                                                         | **Ability Requirements**                                                        |
| ------------------- | ------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Add Tag             | `POST`        | `https://pi.pardot.com/api/v5/objects/forms/<id>/do/addTag`            | Marketing > Forms > Forms > Create AND Marketing > Segmentation > Tags > Create |
| Copy to CMS         | `POST`        | `https://pi.pardot.com/api/v5/objects/forms/<id>/do/copyToCms`         | Marketing > Forms > Forms > Copy to CMS                                         |
| Create              | `POST`        | `https://pi.pardot.com/api/v5/objects/forms`                           | Marketing > Forms > Forms > Create                                              |
| Delete              | `DELETE`      | `https://pi.pardot.com/api/v5/objects/forms/<id>`                      | Marketing > Forms > Forms > Delete                                              |
| Query               | `GET`         | `https://pi.pardot.com/api/v5/objects/forms?<params>`                  | Marketing > Forms > Forms > View                                                |
| Read                | `GET`         | `https://pi.pardot.com/api/v5/objects/forms/<id>?<params>`             | Marketing > Forms > Forms > View                                                |
| Remove Tag          | `POST`        | `https://pi.pardot.com/api/v5/objects/forms/<id>/do/removeTag`         | Marketing > Forms > Forms > Create AND Marketing > Segmentation > Tags > Create |
| Reorder Form Fields | `POST`        | `https://pi.pardot.com/api/v5/objects/forms/<id>/do/reorderFormFields` | Marketing > Forms > Forms > Create                                              |
| Undelete            | `POST`        | `https://pi.pardot.com/api/v5/objects/forms/do/undelete`               | Marketing > Forms > Forms > Delete                                              |

## Fields

### Required Editable Fields

| **Field**          | **Type** | **Description**                                                  |
| ------------------ | -------- | ---------------------------------------------------------------- |
| `campaignId`       | Integer  | The ID of the campaign related to this object.                   |
| `layoutTemplateId` | Integer  | The ID of the layout template related to this object.            |
| `name`             | String   | The name of the object for identification in Account Engagement. |

### Optional Editable Fields

| **Field**           | **Type** | **Description**                                                                                                                                                                                                 |
| ------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `afterFormContent`  | String   | The HTML text displayed below the form.                                                                                                                                                                         |
| `beforeFormContent` | String   | The HTML text displayed above the form.                                                                                                                                                                         |
| `checkboxAlignment` | String   | Possible values: _default_, _horizontal_, _stacked_.                                                                                                                                                            |
| `folderId`          | Integer  | The ID of the folder containing this object.                                                                                                                                                                    |
| `fontColor`         | String   | 6-digit number in hexadecimal format such as #123456.                                                                                                                                                           |
| `fontFamily`        | String   | Possible values: _default_, _"Helvetica, Arial, Sans-serif"_, _"Georgia, Times, Times New Roman, Serif"_, _"Tahoma, Trebuchet MS, Verdana, Helvetica, Arial, Sans-serif"_, _"Courier New, Courier, Monospace"_. |
| `fontSize`          | String   | Possible values: _default_, _8pt, 10pt, 12pt, 14pt, 18pt, 24pt, 36pt_.                                                                                                                                         |
| `isAlwaysDisplay`   | Boolean  | Always display the form after submission. When enabled, the form displays after submission. When disabled, a 10-minute waiting period hides the form after submission.                                          |
| `isCaptchaEnabled`  | Boolean  | Enable explicit bot protection using reCAPTCHA.                                                                                                                                                                 |
| `isCookieless`      | Boolean  | Kiosk/Data Entry Mode: Don't use browser cookies to create prospects.                                                                                                                                           |
| `labelAlignment`    | String   | Possible values: _default_, _above_, _left_.                                                                                                                                                                    |
| `radioAlignment`    | String   | Possible values: _default_, _horizontal_, _stacked_.                                                                                                                                                            |
| `redirectLocation`  | String   | Redirect to this URL instead of showing the "thank you" content.                                                                                                                                                |
| `requiredCharacter` | String   | Possible values: _default_, \*.                                                                                                                                                                                 |
| `showNotProspect`   | Boolean  | Include "Not you?" link to allow visitors to reset the form. Valid when `isCookieless` isn't set.                                                                                                               |
| `submitButtonText`  | String   | The label used for the submit button.                                                                                                                                                                           |
| `thankYouCode`      | String   | Thank you code is typically JavaScript used to call other systems like Google Conversion Tracking.                                                                                                              |
| `thankYouContent`   | String   | The HTML text displayed after the form is submitted.                                                                                                                                                            |
| `trackerDomainId`   | Integer  | The ID of the tracker domain related to this object.                                                                                                                                                            |

### Read-Only Fields

| **Field**               | **Type**                                | **Description**                                                                                                                                                                                                          |
| ----------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `campaign`              | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md)              | Campaign object representing the campaign related to this object. See documentation for Campaign for fields.                                                                                                             |
| `createdAt`             | DateTime                                | Date and time that the object was created.                                                                                                                                                                               |
| `createdBy`             | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                      | User object representing the user who created this object. See documentation for User for fields.                                                                                                                        |
| `createdById`           | Integer                                 | The ID of the user who created this object.                                                                                                                                                                              |
| `embedCode`             | String                                  | The HTML code to embed this form in an iframe.                                                                                                                                                                           |
| `folder`                | [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md)                  | Folder object representing the folder containing this object. See documentation for Folder for fields.                                                                                                                   |
| `id`                    | Integer                                 | The ID of the object.                                                                                                                                                                                                    |
| `isDeleted`             | Boolean                                 | This value is `true` if the object is in the recycle bin in Account Engagement.                                                                                                                                          |
| `isUseRedirectLocation` | Boolean                                 | This value is `true` when the redirect location is valid and enabled.                                                                                                                                                    |
| `layoutTemplate`        | [LayoutTemplate](https://developer.salesforce.com/docs/marketing/pardot/guide/layout-template-v5.md) | Layout Template object representing the layout template related to this object. See documentation for Layout Template for fields.                                                                                        |
| `salesforceCmsId`       | String                                  | The ID of the copied form when using `copyToCms`. If the form isn't successfully copied, the value is `null`.                                                                                                            |
| `salesforceId`          | String                                  | Salesforce ID of the object.                                                                                                                                                                                             |
| `trackerDomain`         | [TrackerDomain](https://developer.salesforce.com/docs/marketing/pardot/guide/tracker-domain-v5.md)   | Tracker Domain object representing the tracker domain related to this object. See documentation for Tracker Domain for fields. A `null` value indicates that the object uses the default tracker domain for the account. |
| `updatedAt`             | DateTime                                | Date and time that the object was updated.                                                                                                                                                                               |
| `updatedBy`             | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                      | User object representing the user who last updated this object. See documentation for User for fields.                                                                                                                   |
| `updatedById`           | Integer                                 | The ID of the user who last updated this object.                                                                                                                                                                         |
| `url`                   | String                                  | The URL of the form.

## Form Create

Create a single form following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post).

Example Request:

```bash
POST /api/v5/objects/forms HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>

{
    "name": "First API Form",
    "campaignId": 10,
    "layoutTemplateId": 8,
    "submitButtonText": "Submit",
    "fontSize": "default",
    "fontFamily": "default",
    "labelAlignment": "default",
    "radioAlignment": "default",
    "checkboxAlignment": "default",
    "requiredCharacter": "default",
    "showNotProspect": false,
    "isAlwaysDisplay": false,
    "isCaptchaEnabled": false,
    "isCookieless": false,
    "trackerDomainId": 15,
    "folderId": 6
}
```

Example response:

`201 Created`

```json
{
  "name": "First API Form",
  "campaignId": 10,
  "layoutTemplateId": 8,
  "submitButtonText": "Submit",
  "fontSize": "default",
  "fontFamily": "default",
  "labelAlignment": "default",
  "radioAlignment": "default",
  "checkboxAlignment": "default",
  "requiredCharacter": "default",
  "showNotProspect": false,
  "isAlwaysDisplay": false,
  "isCaptchaEnabled": false,
  "isCookieless": false,
  "trackerDomainId": 15,
  "folderId": 6
}
```

## Form Read

Retrieve a single form object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/forms/101?fields=id,name,isDeleted,thankYouContent,submitButtonText,campaign.name,createdBy.username,updatedBy.username,createdAt,updatedAt
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 101,
    "name": "Standard Form",
    "isDeleted": false,
    "thankYouContent": "<p>Thank you for filling out the form. We will get back to you shortly.</p>",
    "submitButtonText": "Submit",
    "campaign": {
        "name": "My Campaign"
    },
    "createdAt": "2020-09-29T09:36:56-04:00",
    "updatedAt": "2020-09-29T09:36:56-04:00",
    "createdBy": {
        "username": "jsmith@example.com"
    },
    "updatedBy": {
        "username": "jsmith@example.com"
    }
}
```

## Form Query

Retrieving a collection of forms follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, these fields can be specified. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`

Example request:

```bash
GET /api/v5/objects/forms?fields=id,name,isDeleted,thankYouContent,submitButtonText,campaign.name,createdBy.username,updatedBy.username,createdAt,updatedAt
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "values": [
        {
            "id": 101,
            "name": "Standard Form",
            "isDeleted": false,
            "thankYouContent": "<p>Thank you for filling out the form. We will get back to you shortly.</p>",
            "submitButtonText": "Submit",
            "campaign": {
                "name": "My Campaign"
            },
            "createdAt": "2020-09-29T09:36:56-04:00",
            "updatedAt": "2020-09-29T09:36:56-04:00",
            "createdBy": {
                "username": "jsmith@example.com"
            },
            "updatedBy": {
                "username": "jsmith@example.com"
            }
        }
    ]
}

```

### Filtering Results

When executing a query, these parameters are used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**            | **Description**                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| `deleted`                | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |
| `id`                     | Returns any forms where the ID is equal to the given integer value.                                 |
| `idGreaterThan`          | Returns any forms where the ID is greater than the specified value, non-inclusive.                  |
| `idGreaterThanOrEqualTo` | Returns any forms where the ID is greater than or equal to the specified value.                     |
| `idLessThan`             | Returns any forms where the ID is less than the specified value, non-inclusive.                     |
| `idLessThanOrEqualTo`    | Returns any forms where the ID is less than or equal to the specified value.                        |
| `idList`                 | Returns any forms where the ID is included in the given list of values.                             |
| `name`                   | Returns any forms where Name is equal to the given string value.                                    |

Example request:

```bash
GET /api/v5/objects/forms?fields=id,name&orderBy=id desc&idGreaterThan=150&idLessThan=200
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "values": [
        {
            "id": 168,
            "name": "Spring Intake Form"
        },
        {
            "id": 151,
            "name": "Contact Form"
        }
    ]
}

```

## Form Delete

Deleting a form follows the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#delete-using-delete).

## Form Undelete

Restore a single form from the Account Engagement Recycle Bin.

Example Request

By Form ID

```bash
POST /api/v5/objects/forms/do/undelete HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>

{
	"id": 200
}
```

Example Response

```json
{
  "id": 200,
  "isDeleted": false
}
```

## Reorder Form Fields

Reorder a list of form fields for a given form, this changes a [Form Fields](https://developer.salesforce.com/docs/marketing/pardot/guide/form-field-v5.md) sortOrder. When this action is taken, the new order of fields are seen when querying or reading [Form Fields](https://developer.salesforce.com/docs/marketing/pardot/guide/form-field-v5.md).

Example Request

```bash
POST /api/v5/objects/forms/6/do/reorderFormFields
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "formFieldIds": [51,50,52,53]
}
```

Example Response

```json
HTTP/1.1 204 No Content
```

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the Form object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/forms/1000/do/addTag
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
    "objectType": "form",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from a Form object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST `https://pi.pardot.com/api/v5/objects/forms/1000/do/removeTag`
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

Copy a form to your Salesforce CMS Marketing workspace.

Example Request

```
POST https://pi.pardot.com/api/v5/objects/forms/1000/do/copyToCms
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

---

## Enums

### Font Size

- Default
- 8pt
- 10pt
- 12pt
- 14pt
- 18pt
- 24pt
- 36pt

### Font Family

- Default
- Helvetica
- Arial
- Tahoma
- Trebuchet MS
- Verdana
- Sans-serif
- Georgia
- Times
- Times New Roman
- Serif
- Courier New
- Courier
- Monospace

### Label Alignment

- Default
- Above
- Left

### Radio Alignment

- Default
- Horizontal
- Stacked

### Checkbox Alignment

- Default
- Horizontal
- Stacked

### Required Character

- Default
- `*`

```

```
