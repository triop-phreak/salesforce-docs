---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43ff6a553b0c134625eb09fdff0b9c6203579c756171b398ab115e244f2000b2
title: Custom Field Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/custom-field-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/custom-field-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4178fe772610129f4453e34a48217892b1e113cb2a761e5be395d313b0294d84
products:
  - Marketing Cloud Account Engagement
---
# Custom Field Object

Use custom fields to capture and track more data about your prospects. You can use custom fields in forms and sync the Account Engagement fields with Salesforce fields. Learn more about Account Engagement fields in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_forms_prospect_fields.htm).

The API to access the Custom Field object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                         | **Ability Requirements**                                                             |
| ------------- | ------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/custom-fields/<id>?<params>`     | Prospect > Prospects > Configure Fields                                              |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/custom-fields?<params>`          | Prospect > Prospects > Configure Fields                                              |
| Update        | `PATCH`       | `https://pi.pardot.com/api/v5/objects/custom-fields/<id>?<params>`     | Prospect > Prospects > Configure Fields                                              |
| Delete        | `DELETE`      | `https://pi.pardot.com/api/v5/objects/custom-fields/<id>`              | Prospect > Prospects > Configure Fields                                              |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/custom-fields?<params>`          | Prospect > Prospects > Configure Fields                                              |
| Add Tag       | `POST`        | `https://pi.pardot.com/api/v5/objects/custom-fields/<id>/do/addTag`    | Prospect > Prospects > Configure Fields AND Marketing > Segmentation > Tags > Create |
| Remove Tag    | `POST`        | `https://pi.pardot.com/api/v5/objects/custom-fields/<id>/do/removeTag` | Prospect > Prospects > Configure Fields AND Marketing > Segmentation > Tags > Create |

## Fields

### Required Editable Fields

| **Field** | **Type** | **Description**                                                                                                       |
| --------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| `name`    | String   | Name of the object for identification in Account Engagement.                                                          |
| `fieldId` | String   | User-defined ID of the object.                                                                                        |
| `type`    | String   | Possible values: _Text, "Radio Button", Checkbox, Dropdown, Textarea, Multi-Select, Hidden, Number, Date, "CRM User"_ |

### Optional Editable Fields

| **Field**                   | **Type** | **Description**                                                                                                                                                                                                                                                                                      |
| --------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isRecordMultipleResponses` | Boolean  | True if it records multiple responses, false otherwise.                                                                                                                                                                                                                                              |
| `salesforceId`              | String   | Salesforce Id of the object.                                                                                                                                                                                                                                                                         |
| `isUseValues`               | Boolean  | True if values are used false otherwise.                                                                                                                                                                                                                                                             |
| `valuesPrefill`             | String   | Write-Only field on create operation. Possible values: _Countries, "Country Codes", "US States", "US State Codes", "Canadian Provinces", "Canadian Province Codes", "US States and Canadian Provinces", "US State and Canadian Province Codes", "Japanese Prefectures", "Japanese Prefecture Codes"_ |
| `isRequired`                | Boolean  | True if the custom field is required.                                                                                                                                                                                                                                                                |

### Read-Only Fields

| **Field**           | **Type**           | **Description**                                                                                       |
| ------------------- | ------------------ | ----------------------------------------------------------------------------------------------------- |
| `id`                | Integer            | ID of this object.                                                                                    |
| `isAnalyticsSynced` | Boolean            | True if the object is synced to Analytics.                                                            |
| `createdAt`         | DateTime           | Creation time of this object.                                                                         |
| `updatedAt`         | DateTime           | Last updated time for the object.                                                                     |
| `createdById`       | Integer            | ID of the user who created the object.                                                                |
| `updatedById`       | Integer            | ID of the user who last updated the object.                                                           |
| `createdBy`         | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md) | User object representing the user who created the object. See documentation for User for fields.      |
| `updatedBy`         | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md) | User object representing the user who last updated the object. See documentation for User for fields. |

## Custom Field Create

Create a custom field following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post).

Example Request

```bash
GPOST /api/v5/objects/custom-fields?fields=id, name, fieldId, apiFieldId, type, isRecordMultipleResponses, salesforceId, isUseValues, createdById,, createdAt,
Host: pi.pardot.com
Authorization: Bearer <access-token>

{
	"name":"My Custom Field",
	"fieldId": "myCustomField",
	"type":"text"
}
```

Example Response

```json
{
  "id": 1000,
  "apiFieldId": "myCustomField__c",
  "createdAt": "2021-12-13T14:31:39-08:00",
  "createdById": 2479182,
  "fieldId": "myCustomField",
  "isAnalyticsSynced": false,
  "isRecordMultipleResponses": false,
  "isUseValues": false,
  "name": "My Custom Field",
  "salesforceId": null,
  "type": "text"
}
```

## Custom Field Read

Retrieve a single custom field object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example Request

```bash
GET /api/v5/objects/custom-fields/101?fields=id,name,fieldId
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 232130,
    "name": "Custom Field",
    "fieldId": "custom_field"
}
```

## Custom Field Update

Update a single custom field object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#update-using-patch).

Example Request

```bash
PATCH /api/v5/objects/custom-fields/1000?fields=id, name, fieldId, apiFieldId, type, updatedById, updatedAt
Host: pi.pardot.com
Authorization: Bearer <access-token>

{
	"name":"My Custom Field Updated",
	"fieldId": "updatedCustomField"
}
```

Example Response

```json
{
  "id": 1000,
  "apiFieldId": "updatedCustomField__c",
  "fieldId": "updatedCustomField",
  "name": "My Custom Field Update",
  "type": "text",
  "updatedAt": "2021-12-13T14:47:26-08:00",
  "updatedById": 2479182
}
```

## Custom Field Delete

Delete a custom field object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#delete-using-delete).

Example Request

```bash
DELETE /api/v5/objects/custom-fields/44503Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

`204 No Content`

## Custom Field Query

Retrieving a collection of custom fields follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `createdAt`
- `updatedAt`

Example Request

```bash
GET /api/v5/objects/custom-fields?fields=id,name&orderBy=id
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "values": [
        {
            "id": 101,
            "name": "My Custom Field"
        }
    ]
}
```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| `id`                       | Returns any custom fields where ID is equal to the given integer value.                      |
| `idList`                   | Returns any custom fields where ID is included in the given list of values.                  |
| `idGreaterThan`            | Returns any custom fields where ID is greater than the specified value, non-inclusive.       |
| `idGreaterThanOrEqualTo`   | Returns any custom fields where ID is greater than or equal to the specified value.          |
| `idLessThan`               | Returns any custom fields where ID is less than the specified value, non-inclusive.          |
| `idLessThanOrEqualTo`      | Returns any custom fields where ID is less than or equal to the specified value.             |
| `name`                     | Returns any custom fields where Name is equal to the given string value.                     |
| `createdAt`                | Returns any custom fields where CreatedAt is equal to the given datetime value.              |
| `createdAtAfter`           | Returns any custom fields where CreatedAt is after the given datetime value, non-inclusive.  |
| `createdAtAfterOrEqualTo`  | Returns any custom fields where CreatedAt is after or equal to the given datetime value.     |
| `createdAtBefore`          | Returns any custom fields where CreatedAt is before the given datetime value, non-inclusive. |
| `createdAtBeforeOrEqualTo` | Returns any custom fields where CreatedAt is before or equal to the given datetime value.    |
| `updatedAt`                | Returns any custom fields where UpdatedAt is equal to the given datetime value.              |
| `updatedAtAfter`           | Returns any custom fields where UpdatedAt is after the given datetime value, non-inclusive.  |
| `updatedAtAfterOrEqualTo`  | Returns any custom fields where UpdatedAt is after or equal to the given datetime value.     |
| `updatedAtBefore`          | Returns any custom fields where UpdatedAt is before the given datetime value, non-inclusive. |
| `updatedAtBeforeOrEqualTo` | Returns any custom fields where UpdatedAt is before or equal to the given datetime value.    |

Example Request

```bash
GET /api/v5/objects/custom-fields?fields=id,name&orderBy=id desc&idGreaterThan=200&idLessThan=300
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "values": [
        {
            "id": 283,
            "name": "Custom Field 1"
        },
        {
            "id": 282,
            "name": "Custom Field 2"
        },
        {
            "id": 239,
            "name": "Custom Field 3"
        },
        {
            "id": 202,
            "name": "Custom Field 4"
        }
    ]
}
```

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the Custom Field object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/custom-fields/1000/do/addTag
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
    "objectType": "custom-field",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from a Custom Field object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/custom-fields/1000/do/removeTag
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
  "tagId": 100
}
```

Example Response

Returns code `204 no content`.
