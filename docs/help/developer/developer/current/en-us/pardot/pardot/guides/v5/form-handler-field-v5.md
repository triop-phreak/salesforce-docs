---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbab797e3f63c5127092bfe2a981e1e839d8dd017f87f3134570eb9f5cb7f096
title: Form Handler Field Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/form-handler-field-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/form-handler-field-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38e993c60e9136f9f18af65335b93c8334ed618788688fc2f3bd0934ec762253
products:
  - Marketing Cloud Account Engagement
---
# Form Handler Field Object

Form handlers are an alternative to Account Engagement forms. Form handlers contain form handler fields to gather information from prospects. You can use a form handler to integrate your third-party or custom forms with Account Engagement to track submission data.
Learn more about form handlers in [Salesforce Help](https://help.salesforce.com/s/articleView?id=sf.pardot_form_handlers.htm).

The API to access the Form Handler Field object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                           | **Ability Requirements**               |
| ------------- | ------------- | ------------------------------------------------------------------------ | -------------------------------------- |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/form-handler-fields`               | Forms > Form Handlers > Create ability |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/form-handler-fields/<id>?<params>` | Forms > Form Handlers > View ability   |
| Update        | `PATCH`       | `https://pi.pardot.com/api/v5/objects/form-handler-fields/<id>`          | Forms > Form Handlers > Create ability |
| Delete        | `DELETE`      | `https://pi.pardot.com/api/v5/objects/form-handler-fields/<id>`          | Forms > Form Handlers > Delete ability |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/form-handler-fields?<params>`      | Forms > Form Handlers > View ability   |

## Fields

### Required Editable Fields

These fields are required only for the create operation.

| **Field**            | **Type** | **Description**                                                                                                                                                                                                                                                                                                                 |
|----------------------|----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `name`               | String   | Name of the object for identification in Account Engagement.                                                                                                                                                                                                                                                                    |
| `formHandlerId`      | Integer  | The ID of the form handler this field belongs to.                                                                                                                                                                                                                                                                               |
| `dataFormat`         | Enum     | The field's data format. Values are "text", "number","email", "email not from isps and free email providers", and "email with valid mail server".                                                                                                                                                                               |
| `prospectApiFieldId` | String   | The name of the Account Engagement prospect field that the form handler field is mapped to. On standard fields the value is the name of the field. For example, "firstName". If mapping to a custom field, the value is the field name followed by \_\_c. For example, the custom field "foodChoice" becomes "foodChoice\_\_c". |

### Optional Editable Fields

| **Field**                | **Type** | **Description**                                                                                                                                   |
|--------------------------|----------|---------------------------------------------------------------------------------------------------------------------------------------------------|
| `isMaintainInitialValue` | Boolean  | When `true`, the field maintains the initial value upon subsequent form submissions.                                                              |
| `errorMessage`           | String   | Error message for the field. If `isRequired` is `true`, and `errorMessage` is not provided, it assumes a default value: `This field is required.` |
| `isRequired`             | Boolean  | Defaults to `false`. When `true`, the field will be required for a valid submission of the form handler.                                          |

### Read-Only Fields

| **Field**     | **Type**                           | **Description**                                                                                  |
|---------------|------------------------------------|--------------------------------------------------------------------------------------------------|
| `id`          | Integer                            | ID of this object.                                                                               |
| `createdAt`   | DateTime                           | Creation time of this object.                                                                    |
| `createdById` | Integer                            | ID of the user who created the object.                                                           |
| `createdBy`   | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                 | User object representing the user who created the object. See documentation for User for fields. |
| `formHandler` | [Form Handler](https://developer.salesforce.com/docs/marketing/pardot/guide/form-handler-v5.md) | Form Handler object that the field belongs to. See documentation for Form Handler for fields.    |


## Form Handler Field Create

Create a single form handler field following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post).

Example request:

```bash
POST /api/v5/objects/form-handler-fields HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>

{
    "dataFormat": "text",
    "errorMessage": "This field is required.",
    "formHandlerId": 1000,
    "isMaintainInitialValue": false,
    "isRequired": true,
    "name": "Salutation",
    "prospectApiFieldId": "salutation"
}
```

Example response:

`201 Created`

```json
{
  "id": 9423
}
```

## Form Handler Field Read

Retrieve a single form handler field object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
ET /api/v5/objects/form-handler-fields/3000?fields=id,name,formHandlerId,isMaintainInitialValue,isRequired,createdAt,createdById,dataFormat,errorMessage,prospectApiFieldId HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
{
  "id": 3000,
  "createdAt": "2021-05-27T06:58:58-07:00",
  "createdById": null,
  "dataFormat": "email",
  "errorMessage": "This field is required.",
  "formHandlerId": 1000,
  "isMaintainInitialValue": false,
  "isRequired": true,
  "name": "email",
  "prospectApiFieldId": "email"
}
```

## Form Handler Field Update

Updating a form handler field follows the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#update-using-patch).

## Form Handler Field Delete

Deleting a form handler field follows the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#delete-using-delete).

## Form Handler Field Query

Retrieving a collection of form handler fields follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `createdAt`
- `formHandlerId`

Example Request

```bash
GET /api/v5/objects/form-handler-fields?fields=id,name,formHandlerId&orderBy=ID HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
"values": [
        {
            "id": 2913,
            "formHandlerId": 1000,
            "name": "email"
        },
        {
            "id": 2915,
            "formHandlerId": 1000,
            "name": "first_name"
        },
        {
            "id": 2917,
            "formHandlerId": 1000,
            "name": "last_name"
        }
]
```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| `id`                       | Returns any form handler field where ID is equal to the given integer value.                      |
| `idList`                   | Returns any form handler field where ID is included in the given list of values.                  |
| `idGreaterThan`            | Returns any form handler field where ID is greater than the specified value, non-inclusive.       |
| `idGreaterThanOrEqualTo`   | Returns any form handler field where ID is greater than or equal to the specified value.          |
| `idLessThan`               | Returns any form handler field where ID is less than the specified value, non-inclusive.          |
| `idLessThanOrEqualTo`      | Returns any form handler field where ID is less than or equal to the specified value.             |
| `formHandlerId`            | Returns any form handler field where formHandlerId is equal to the given integer.                 |
| `createdAt`                | Returns any form handler field where CreatedAt is equal to the given datetime value.              |
| `createdAtAfter`           | Returns any form handler field where CreatedAt is after the given datetime value, non-inclusive.  |
| `createdAtAfterOrEqualTo`  | Returns any form handler field where CreatedAt is after or equal to the given datetime value.     |
| `createdAtBefore`          | Returns any form handler field where CreatedAt is before the given datetime value, non-inclusive. |
| `createdAtBeforeOrEqualTo` | Returns any form handler field where CreatedAt is before or equal to the given datetime value.    |

Example Request

```bash
GET /api/v5/objects/form-handler-fields?orderBy=ID&fields=id,name,formHandlerId&formHandlerId=1000 HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
"values": [
        {
            "id": 2913,
            "formHandlerId": 1000,
            "name": "email"
        },
        {
            "id": 2915,
            "formHandlerId": 1000,
            "name": "first_name"
        },
        {
            "id": 2917,
            "formHandlerId": 1000,
            "name": "last_name"
        },
        {
            "id": 9421,
            "formHandlerId": 1000,
            "name": "Salutation"
        }
    ]
```
